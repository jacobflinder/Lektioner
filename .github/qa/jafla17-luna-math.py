"""Independent checks for the physics and exact-value pilot explanations."""
from decimal import Decimal, ROUND_HALF_UP
from fractions import Fraction
from math import isclose, sqrt

checks = 0

def check(condition):
    global checks
    assert condition
    checks += 1

# SI conversion factors apply once per spatial dimension.
for n in (1, 2, 7, 12):
    for power in (1, 2, 3):
        check(Fraction(n) * 10**power == n * Fraction(10)**power)
check(10**3 == 1000)
check(Fraction(1, 1000) * 1000 == 1)  # litre fraction for 1 cm³
check(Fraction(18, 1) / Fraction(36, 10) == 5)
check(Fraction(1, 10**3) == Fraction(1, 1000))
check((-2)**2 == 4 and -(2**2) == -4)
for raw, expected in [('0.005198','0.00520'), ('0.003405','0.00341'), ('0.007105','0.00711')]:
    x = Decimal(raw)
    rounded = x.quantize(Decimal(1).scaleb(x.adjusted()-2), rounding=ROUND_HALF_UP)
    check(str(rounded) == expected)
# Density in g/cm³ is numerically equal to kg/dm³; kg/m³ is 1000 times larger.
for rho in (Fraction(27,10), Fraction(1), Fraction(78,10)):
    for volume in (1, 2, 20, 35):
        mass = rho * volume
        check(mass / volume == rho)
        check(mass / rho == volume)
        check((rho * Fraction(1,1000)) * 1000 == rho)  # kg per g and dm³ per cm³
        check(rho * 1000 / 1000 == rho)  # kg/m³ to kg/dm³
check(Fraction(27,10)*20 == 54)
# Pythagoras and exact trigonometric ratios.
check(1**2+1**2 == 2)
check(2**2-1**2 == 3)
check(isclose(1/sqrt(2), sqrt(2)/2))
check(isclose(1/sqrt(3), sqrt(3)/3))
for sine, cosine in ((0,1), (0.5,sqrt(3)/2), (sqrt(2)/2,sqrt(2)/2),
                     (sqrt(3)/2,0.5), (1,0)):
    check(isclose(sine*sine+cosine*cosine, 1))
    if cosine:
        check(isclose((sine/cosine)*cosine, sine))
    else:
        check(sine == 1)  # tangent is undefined at 90°
check(isclose(12*0.5, 6))
check(isclose(12*sqrt(3)/2, 6*sqrt(3)))
print(f"PASS {checks} independent mathematical checks")
