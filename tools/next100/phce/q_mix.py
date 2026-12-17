Q = [
    ('Concrete contains 164 L water, 112 L binder solids and 4.5% air per cubic meter. What aggregate volume remains?', '679 L of solids', ['724 L of solids', '769 L of solids', '791 L of solids'], 'The air occupies 45 L of the 1,000 L total. Subtract water, binder solids and air to obtain 1,000 - 164 - 112 - 45 = 679 L of aggregate solids.', 'F193 Caltrans Concrete Technology 3, absolute volume method [ct3]'),
    ('Ground starts 3.6 m below a road hinge and rises 10% outward. Where does a 2H:1V fill slope from the hinge meet it?', '6 m outward, 3 m down', ['9 m outward, 4.5 m down', '7.2 m outward, 3.6 m down', '3 m outward, 1.5 m down'], 'The side slope falls 0.50 m per horizontal meter while the ground rises 0.10 m. The gap closes at 0.60 m per meter, so the catch is 3.6 / 0.60 = 6 m out and 3 m below the hinge. A 7.2 m offset would assume level ground.', 'F194 WSDOT Highway Surveying Manual 15-02.2 [survey15]'),
    ('A 3 m Euler-Bernoulli cantilever with constant EI=9,000 kN·m² carries uniform 8 kN/m transverse loading throughout. What peak deflection results?', '9 mm at the free end', ['12 mm at the free end', '18 mm at midspan', '6 mm at midspan'], 'For a uniform transverse load the free end deflects by wL⁴/(8EI). Substitution gives 8 × 3⁴ / (8 × 9,000) = 0.009 m, or 9 mm. The intensity enters directly, without another multiplication by span.', 'F195 Delft frame deflection differential equation and bending equilibrium [tu92, tu20]'),
    ('A steady atmospheric water jet (994 kg/m³, 17.5 L/s) strikes a fixed plate normally at 13.6 m/s and exits tangentially. Ignoring weight, what normal force results?', '236.6 N', ['238.0 N', '473.1 N', '476.0 N'], 'The normal exit speed is zero. Mass flow is 994 × 0.0175 = 17.395 kg/s. Multiplying by 13.6 m/s gives 236.572 N. Using 1,000 kg/m³ would give 238 N. Doubling either force assumes a reversal of flow.', 'F196 UTA fluid mechanics experiment 5 section 7, jet momentum [flu5]'),
    ('Steady homogeneous traffic flows at 1,260 vehicles/h per lane. At 45 km/h space mean speed, what density follows?', '28 vehicles/km per lane', ['35 vehicles/km per lane', '21 vehicles/km per lane', '42 vehicles/km per lane'], 'For steady homogeneous traffic, flow equals density times space mean speed. Dividing the lane flow by 45 km/h gives 28 vehicles per kilometer in that lane.', 'F197 Fundamentals of Transportation 5.2 Traffic Flow [transportfl]'),
    ('Under a vertical point load P on a homogeneous isotropic linear elastic half-space, use Δσz=3P/(2πz²) on axis. What stress increase does 900 kN cause at 3 m depth?', '47.7 kPa', ['15.9 kPa', '95.5 kPa', '31.8 kPa'], 'On the load axis the vertical increment depends on the square of depth z. Using 900 kN and 3 m gives 2,700 / (18π) = 47.7 kPa to one decimal. This excludes any initial overburden stress.', 'F198 Newcastle foundation engineering 3.2, equation 3.1 at zero offset [fd3-2]'),
    ('Column effective lengths about x and y are 4.8 and 3.6 m. Corresponding radii of gyration are 48 and 30 mm. Which axis and slenderness govern ideal flexural buckling?', 'y axis at 120', ['x axis at 100', 'x axis at 160', 'y axis at 75'], 'Use matching lengths and radii in consistent units. The x ratio is 4,800 / 48 = 100 and the y ratio is 3,600 / 30 = 120. The larger ratio governs despite the shorter effective length.', 'F199 Caltrans BDP 6.1.6.1 and 6.1.6.2, flexural buckling [br61]'),
    ('A contractor receives ₱133,100 after three years. At 10% effective annual interest, what is its present worth?', '₱100,000', ['₱102,385', '₱110,000', '₱121,000'], 'Discount once for each of three annual periods. Dividing ₱133,100 by 1.10³ gives ₱100,000. The ₱121,000 amount discounts only the first year.', 'F200 NIST HB 135e2025 3.1.1 and 3.2.1 [niste25]'),
]

CHECKS = [
    (1000-164-112-.045*1000,679),  # F193
    (3.6/(.5+.1),6),(6*.5,3),  # F194
    (round(8*3**4/(8*9000)*1000),9),  # F195
    (round(994*0.0175*13.6,1),236.6),  # F196
    (1260/45,28),  # F197
    (round(3*900/(2*3.141592653589793*3**2),1),47.7),  # F198
    (4800/48,100),(3600/30,120),  # F199
    (round(133100/1.10**3),100000),  # F200
]
