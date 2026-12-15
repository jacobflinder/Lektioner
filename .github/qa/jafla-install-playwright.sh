#!/usr/bin/env bash
# Only on ephemeral GitHub-hosted Ubuntu CI. Keep Ubuntu signature checks intact.
set -euo pipefail
[[ "$#" == 1 && ( "$1" == chromium || "$1" == webkit ) ]]
[[ "${GITHUB_ACTIONS:-}" == true && "${RUNNER_OS:-}" == Linux ]]
npm install --no-save playwright@1.56.1
backup="$(mktemp -d)"
moved=()
restore() {
  local f
  for f in "${moved[@]}"; do sudo mv "$backup/$(basename "$f")" "$f"; done
  rmdir "$backup"
}
trap restore EXIT
# The failing repository is not used by Playwright. Only move a dedicated
# verified Microsoft prod source file, never Ubuntu sources or mixed files.
for f in /etc/apt/sources.list.d/microsoft-prod.list /etc/apt/sources.list.d/microsoft-prod.sources /etc/apt/sources.list.d/microsoft.list /etc/apt/sources.list.d/microsoft.sources; do
  [[ -f "$f" && ! -L "$f" ]] || continue
  if grep -Fq 'https://packages.microsoft.com/ubuntu/24.04/prod' "$f"; then
    urls="$(grep -oE 'https?://[^[:space:]]+' "$f" | sort -u)"
    [[ "$urls" == 'https://packages.microsoft.com/ubuntu/24.04/prod' || "$urls" == 'https://packages.microsoft.com/ubuntu/24.04/prod/' ]] || continue
    sudo mv "$f" "$backup/$(basename "$f")"
    moved+=("$f")
    echo "Temporarily isolated unrelated Microsoft prod package source for browser dependency installation."
  fi
done
for attempt in 1 2 3; do
  if npx playwright install --with-deps "$1"; then exit 0; fi
  [[ "$attempt" != 3 ]] || exit 1
  sleep 5
done
