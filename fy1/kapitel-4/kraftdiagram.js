(() => {
  'use strict';
  const colors = { force: '#08788b', opposing: '#ad531c', resultant: '#314b88' };
  const rect = (x, y, width, height, attributes = '') =>
    `<rect x="${x}" y="${y}" width="${width}" height="${height}" ${attributes}/>`;

  function forceDiagram({ id, title, vectors, origin = [198, 111], extra = '', backdrop = '', height = 220 }) {
    const arrow = (kind, color) => `<marker id="${id}-${kind}" viewBox="0 0 9 10" refX="8" refY="5" markerWidth="8" markerHeight="8" orient="auto" markerUnits="userSpaceOnUse"><path d="M0 0L9 5 0 10Z" fill="${color}"/></marker>`;
    return `<svg viewBox="0 0 396 ${height}" role="img" aria-labelledby="${id}-title">
      <title id="${id}-title">${title}</title>
      <defs>${Object.entries(colors).map(([kind, color]) => arrow(kind, color)).join('')}</defs>
      ${backdrop}
      <circle cx="${origin[0]}" cy="${origin[1]}" r="5" fill="#173b48"/>
      ${vectors.map(({ from = origin, to, label, at, kind = 'force', hidden = false, name }) => {
        const color = colors[kind];
        return `<g ${name ? `id="${id}-${name}"` : ''} ${hidden ? 'hidden="hidden"' : ''}>
          <line x1="${from[0]}" y1="${from[1]}" x2="${to[0]}" y2="${to[1]}" stroke="${color}" stroke-width="3" marker-end="url(#${id}-${kind})"/>
          <text x="${at[0]}" y="${at[1]}" fill="${color}" font-family="system-ui" font-size="16" font-weight="650">${label}</text>
        </g>`;
      }).join('')}
      ${extra}
    </svg>`;
  }

  window.Fy1Force = { ...window.Fy1Motion, diagram: forceDiagram, rect };
})();
