"""Fact sheet for the ISA Certified Arborist bank. Every fact was read in a source listed in
sources.md (2026-12-07). Rows are (id, segment, topic, type, fact, source tag). Ids are fixed: a removed fact's id is
not reused, and new rows take the next free number.

Where published guidance differs between sources (mulch depth, protection zone size, rope strength,
diversity targets), the fact names its source, and the question must name it too."""

NC3 = "NCSU Gardener Handbook ch.3 Botany"
NC1 = "NCSU Gardener Handbook ch.1 Soils"
NC4 = "NCSU Gardener Handbook ch.4 Insects"
NC5 = "NCSU Gardener Handbook ch.5 Diseases"
NC7 = "NCSU Gardener Handbook ch.7 Diagnostics"
NC8 = "NCSU Gardener Handbook ch.8 IPM"
NC11 = "NCSU Gardener Handbook ch.11 Woody Ornamentals"
NC13 = "NCSU Gardener Handbook ch.13 Propagation"
CODIT = "Shigo and Marx 1977, USDA AIB 405"
USFS = "USFS How to Prune Trees 2012"
PMT = "ISA Pruning Mature Trees"
MTC = "ISA Mature Tree Care"
TOP = "ISA Why Topping Hurts Trees"
RTR = "ISA Recognizing Tree Risk"
BUY = "ISA Buying High-Quality Trees"
NTP = "ISA New Tree Planting"
MUL = "ISA Proper Mulching Techniques"
TDC = "ISA Treatment of Trees Damaged by Construction"
BEN = "ISA Benefits of Trees"
TRA = "ISA Basic TRA Form Instructions 2025"
PUR = "Purdue FNR-463-W Construction and Trees"
AG685 = "NC State AG-685 Construction and Tree Protection"
R269 = "OSHA 1910.269(r) line-clearance tree trimming"
C269 = "OSHA 1910.269(b)-(c) first aid and job briefing"
R266 = "OSHA 1910.266 logging operations"
GAL = "Galvin 1999, Journal of Arboriculture 25(3)"
WDNR = "Wisconsin DNR Replanting with Diversity 2018"
DOE = "US DOE Energy Saver Guide to Home Landscaping 2021"

_ROWS = [
    # ---------- BIO: Tree Biology ----------
    ("F001", "BIO", "roots and water movement", "rule", "Most water and nutrients enter a root through its root hairs, which live only a few days or weeks, so older sections of root have none.", NC3),
    ("F002", "BIO", "roots and water movement", "rule", "Transpiration, the loss of water vapor mainly through the stomata, is what pulls water up through the xylem.", NC3),
    ("F007", "BIO", "stems, wood and bark", "rule", "The vascular cambium is a thin layer between xylem and phloem: it lays down new wood on its inner side and new bark on its outer side, which is how a stem grows in diameter.", NC3),
    ("F008", "BIO", "stems, wood and bark", "definition", "Heartwood is the darker center of a trunk that was once sapwood; its cells no longer conduct water, while the sapwood around it still does.", NC3),
    ("F009", "BIO", "stems, wood and bark", "rule", "The inner bark is the phloem, and the outer bark is made of cork cells produced by the cork cambium.", NC3),
    ("F010", "BIO", "stems, wood and bark", "definition", "A node is the point on a stem where a leaf and its bud are attached, and the internode is the length of stem between two nodes.", NC3),
    ("F013", "BIO", "leaves, photosynthesis and energy", "condition", "Guard cells close the stomata in high heat with low humidity, during drought, and usually in the dark.", NC3),
    ("F014", "BIO", "leaves, photosynthesis and energy", "rule", "Starch is the main form in which a plant stores the carbohydrate it makes.", NC3),
    ("F015", "BIO", "leaves, photosynthesis and energy", "condition", "Respiration rises quickly with temperature, so on very hot nights a plant can use sugar faster than it made it by day.", NC3),
    ("F016", "BIO", "growth, hormones and phenology", "role", "Auxin made in the shoot tip holds back the lateral buds below it (apical dominance); removing the terminal bud lets those lateral buds grow.", NC3),
    ("F017", "BIO", "growth, hormones and phenology", "role", "Cytokinins promote cell division and shoot growth and work against auxin's hold on the lateral buds.", NC3),
    ("F018", "BIO", "growth, hormones and phenology", "role", "Ethylene is the only plant hormone that is a gas; it speeds aging and ripening and is the main hormone behind leaf and fruit drop.", NC3),
    ("F019", "BIO", "growth, hormones and phenology", "role", "Abscisic acid is a stress hormone: it closes the stomata in drought or high heat and is involved in bud and seed dormancy.", NC3),
    ("F020", "BIO", "growth, hormones and phenology", "condition", "Many buds must go through a set number of chilling hours before they will grow in spring, and a warm spell in winter can bring early bud break that a later freeze then damages.", NC3),
    ("F021", "BIO", "growth, hormones and phenology", "definition", "Apical meristems at the shoot and root tips give growth in length, and lateral meristems give secondary growth, the wood and bark that thicken a stem.", NC3),
    ("F022", "BIO", "growth, hormones and phenology", "definition", "An excurrent tree has strong apical control and a pyramidal crown with one central leader, as most conifers do; a decurrent tree has weak apical control and a rounded crown, as most hardwoods do.", USFS),
    ("F023", "BIO", "CODIT and response growth", "rule", "Trees do not replace injured tissue the way animals do; they wall the injured and infected wood off, which is the idea behind CODIT, compartmentalization of decay in trees.", CODIT),
    ("F024", "BIO", "CODIT and response growth", "role", "In the CODIT model Wall 1 is the plugging of the vessels or tracheids above and below a wound; it resists spread up and down the stem and is the weakest wall.", CODIT),
    ("F025", "BIO", "CODIT and response growth", "role", "In the CODIT model Wall 4 is the barrier zone the cambium forms after wounding; it separates the wood present when the tree was wounded from the wood formed afterwards and is the strongest wall.", CODIT),
    ("F026", "BIO", "CODIT and response growth", "role", "In the CODIT model Wall 2 is the last cells of each growth ring, which resist spread inward, and Wall 3 is the ray cells, which resist spread sideways around the stem.", CODIT),
    ("F027", "BIO", "CODIT and response growth", "condition", "Wood formed after a wound stays protected by the barrier zone unless the tree is wounded again; each new wound starts another column of defect.", CODIT),
    ("F028", "BIO", "CODIT and response growth", "definition", "Response growth is the extra wood a tree lays down where it is loaded or damaged: reaction wood, woundwood and flexure wood.", TRA),
    ("F029", "BIO", "reproduction and propagation", "definition", "A dioecious species carries male and female flowers on separate plants, as hollies do; a monoecious species carries separate male and female flowers on the same plant.", NC3),
    ("F030", "BIO", "reproduction and propagation", "rule", "A graft joins a scion, the top piece with buds, to a rootstock, and it takes only where the cambium of the two is in contact.", NC13),
    ("F031", "BIO", "reproduction and propagation", "rule", "Asexual propagation (cuttings, layering, grafting) gives plants genetically identical to the parent, which is why it is used to keep a cultivar true; seedlings differ from their parents.", NC13),
    ("F032", "BIO", "reproduction and propagation", "definition", "Scarification breaks or thins a hard seed coat, and stratification is a period of moist chilling that breaks a seed's internal dormancy.", NC13),

    # ---------- IDS: Tree Identification and Selection ----------
    ("F033", "IDS", "classification and scientific names", "rule", "In a scientific name the genus is capitalized, the specific epithet is lowercase, and the whole name is italicized or underlined.", NC3),
    ("F034", "IDS", "classification and scientific names", "rule", "A cultivar name follows the species name, is set in single quotes and has each word capitalized, as in Cornus florida 'White Cloud'.", NC3),
    ("F036", "IDS", "classification and scientific names", "definition", "A variety is a naturally occurring subset of a species that comes true from seed; a cultivar is selected by people and is usually propagated vegetatively to keep its traits.", NC3),
    ("F037", "IDS", "classification and scientific names", "rule", "Gymnosperms such as conifers and ginkgo bear seeds that are not enclosed in a fruit; angiosperms are flowering plants whose seeds are held in a fruit.", NC3),
    ("F038", "IDS", "leaf, twig and fruit features", "sign", "A bud sits in the angle where a whole leaf joins the stem but never at the base of a leaflet, which is how to tell a compound leaf from a twig of simple leaves.", NC3),
    ("F040", "IDS", "leaf, twig and fruit features", "definition", "A pinnately compound leaf has leaflets along both sides of a central axis, the rachis; a palmately compound leaf has all its leaflets arising from the end of the petiole.", NC3),
    ("F041", "IDS", "leaf, twig and fruit features", "sign", "Monocots such as palms have parallel leaf veins, vascular bundles scattered through the stem and no secondary growth; dicots have netted veins and bundles in a ring.", NC3),
    ("F042", "IDS", "leaf, twig and fruit features", "condition", "A palm has a single growing point at its top, so cutting the top off a palm kills it, while a broadleaf tree redirects growth to other buds.", NC3),
    ("F043", "IDS", "leaf, twig and fruit features", "definition", "A drupe is a fleshy fruit with a single hard stone, as in cherry and plum; a pome, as in apple and pear, has a core formed from five fused ovaries.", NC3),
    ("F044", "IDS", "leaf, twig and fruit features", "definition", "A terminal bud sits at the tip of a twig, lateral buds sit along its sides, and an adventitious bud arises elsewhere, such as on an internode, on callus at a cut, or on a root.", NC3),
    ("F045", "IDS", "matching species to the site", "rule", "USDA plant hardiness zones are based on the average annual minimum winter temperature.", NC11),
    ("F049", "IDS", "matching species to the site", "rule", "Smaller nursery trees transplant more easily and recover faster than large ones.", NC11),
    ("F050", "IDS", "matching species to the site", "condition", "'Bradford' pear tends to grow several main branches from one point on the stem, which gives included bark and large limb failures as the tree matures.", GAL),

    # ---------- SOI: Soil Management ----------
    ("F052", "SOI", "soil texture, structure and water", "number", "Sand particles are 2.0 to 0.05 mm across, silt 0.05 to 0.002 mm, and clay smaller than 0.002 mm.", NC1),
    ("F053", "SOI", "soil texture, structure and water", "number", "An ideal soil is about half solids and half pore space, with the pore space shared equally between air and water; the solids are about 45 percent mineral and 5 percent organic matter.", NC1),
    ("F054", "SOI", "soil texture, structure and water", "definition", "Field capacity is the water a soil holds once gravity has drained the large pores, about a day after a soaking rain.", NC1),
    ("F055", "SOI", "soil texture, structure and water", "definition", "The permanent wilting point is reached when the only water left is held so tightly in the smallest pores that plants cannot take it up.", NC1),
    ("F056", "SOI", "soil texture, structure and water", "rule", "Adding organic matter improves a soil's structure but does not change its texture, which is fixed by its shares of sand, silt and clay.", NC1),
    ("F057", "SOI", "soil texture, structure and water", "condition", "Compaction squeezes air and water out of the pores, so water soaks in more slowly, more runs off, drainage slows and roots are restricted; clay compacts most easily when it is wet.", NC1),
    ("F058", "SOI", "soil chemistry and biology", "rule", "The pH scale is logarithmic: a soil at pH 6 is ten times more acidic than one at pH 7, and a soil at pH 5 is a hundred times more acidic.", NC1),
    ("F059", "SOI", "soil chemistry and biology", "rule", "Lime raises soil pH, and elemental sulfur lowers it.", NC1),
    ("F060", "SOI", "soil chemistry and biology", "definition", "Cation exchange capacity is the soil's negative charge that holds positively charged nutrients; soils high in clay or organic matter have a high capacity and sandy soils a low one.", NC1),
    ("F061", "SOI", "soil chemistry and biology", "sign", "Nitrogen, phosphorus, potassium and magnesium move within the plant, so a shortage shows first on the older leaves; iron does not move, so iron deficiency shows as yellowing between the veins of the youngest leaves.", NC1),
    ("F062", "SOI", "soil chemistry and biology", "condition", "A high soil pH can leave iron and manganese unavailable to a tree even when the soil holds enough of them.", NC1),
    ("F063", "SOI", "soil chemistry and biology", "rule", "Negatively charged nutrients such as nitrate are not held by soil particles and leach out with water.", NC1),
    ("F064", "SOI", "fertilization, mulch and soil improvement", "rule", "The three numbers of a fertilizer grade give the percent by weight of nitrogen, phosphate and potash, in that order.", NC1),
    ("F066", "SOI", "fertilization, mulch and soil improvement", "number", "ISA recommends organic mulch 2 to 4 inches (5 to 10 cm) deep, kept off the trunk and spread out toward the dripline.", MUL),
    ("F067", "SOI", "fertilization, mulch and soil improvement", "condition", "ISA: use a thinner layer of fine-textured mulch, 2 to 3 inches, than of coarse wood chips, 3 to 4 inches, and less mulch on a poorly drained site; on a wet soil, deep mulch can hold excess moisture in the root zone and cause root rot.", MUL),
    ("F068", "SOI", "fertilization, mulch and soil improvement", "condition", "The salts in a quick-release fertilizer can draw water out of the roots and burn them.", TDC),
    ("F069", "SOI", "fertilization, mulch and soil improvement", "sign", "ISA: mulch piled against the trunk, a mulch volcano, can stress the stem tissues and may lead to insect and disease problems; piled high against a young tree it can shelter rodents that chew the bark and girdle the tree.", MUL),
    ("F070", "SOI", "fertilization, mulch and soil improvement", "rule", "Compacted soil around an established tree is loosened mechanically or with compressed air, which breaks up the soil with little harm to the roots.", TDC),

    # ---------- INS: Installation and Establishment ----------
    ("F071", "INS", "nursery stock and handling", "number", "ISA: the root ball of a balled-and-burlapped tree should be at least 10 to 12 times as wide as the trunk diameter measured 6 inches (15 cm) above the trunk flare.", BUY),
    ("F072", "INS", "nursery stock and handling", "sign", "On good balled-and-burlapped stock the trunk flare can be seen at the top of the root ball, and the top of the ball is flat.", BUY),
    ("F073", "INS", "nursery stock and handling", "condition", "Roots circling inside a container can girdle the tree later, so fine circling roots are cut away and larger ones straightened before planting.", BUY),
    ("F075", "INS", "nursery stock and handling", "rule", "Lift and carry a tree by its root ball, never by the trunk.", NTP),
    ("F076", "INS", "planting hole, depth and backfill", "number", "Dig the planting hole 2 to 3 times as wide as the root ball but only as deep as the root ball.", NTP),
    ("F077", "INS", "planting hole, depth and backfill", "rule", "Set a new tree so its trunk flare is partly visible above the soil once planting is finished.", NTP),
    ("F079", "INS", "planting hole, depth and backfill", "rule", "ISA advises against fertilizing a tree at planting time.", NTP),
    ("F081", "INS", "planting hole, depth and backfill", "rule", "Once a balled-and-burlapped tree is standing in the hole, remove the wire basket or at least cut away its top rings so wire is not left at the surface.", NTP),
    ("F082", "INS", "staking, mulch and early care", "condition", "Stake a new tree only when it needs it, as with bare-root stock or a windy site; trees left unstaked develop stronger trunks and root systems.", NTP),
    ("F083", "INS", "staking, mulch and early care", "number", "ISA: stakes and ties come off after the first year of growth.", NTP),
    ("F084", "INS", "staking, mulch and early care", "rule", "ISA's 2012 staking advice: if a tree is staked, a wide, flexible tie on the lower half of the trunk holds it upright and still lets the tree move.", "ISA Don't Plant and Run 2012"),
    ("F085", "INS", "staking, mulch and early care", "rule", "At planting, prune only branches that are dead or broken.", NTP),
    ("F086", "INS", "staking, mulch and early care", "number", "ISA New Tree Planting: water a new tree at least once a week when it does not rain, and more often in hot, windy weather.", NTP),
    ("F088", "INS", "transplanting and establishment", "condition", "The best time to plant is the dormant season: in fall after leaf drop or in early spring before bud break.", NTP),
    ("F089", "INS", "transplanting and establishment", "rule", "A balled-and-burlapped tree leaves a large part of its root system behind in the nursery when it is dug.", NTP),
    ("F090", "INS", "transplanting and establishment", "rule", "ISA New Tree Planting: hold off corrective pruning of a newly planted tree until it has had a full season of growth in its new place.", NTP),

    # ---------- PRU: Pruning ----------
    ("F091", "PRU", "branch anatomy and where to cut", "definition", "The branch collar is the swollen area of stem tissue around the base of a branch, and the branch bark ridge is the raised line of bark on the upper side of the union.", USFS),
    ("F092", "PRU", "branch anatomy and where to cut", "rule", "A branch removal cut is made just outside the branch bark ridge and the branch collar, leaving the collar on the tree and no stub.", USFS),
    ("F093", "PRU", "branch anatomy and where to cut", "sign", "A correct pruning cut closes with an even ring of woundwood all the way round; a flush cut closes from the sides with little woundwood at the top and bottom.", USFS),
    ("F094", "PRU", "branch anatomy and where to cut", "rule", "On a dead branch where the collar has grown out along the stub, cut just beyond the collar and do not cut into the living tissue.", PMT),
    ("F095", "PRU", "branch anatomy and where to cut", "sign", "A U-shaped branch union is strong; a tight V-shaped union tends to trap included bark and is weak.", USFS),
    ("F096", "PRU", "branch anatomy and where to cut", "sequence", "A heavy limb comes off in three cuts: an undercut a little way out from the union, a top cut slightly farther out to drop the limb, then the final cut of the stub at the collar.", PMT),
    ("F097", "PRU", "branch anatomy and where to cut", "rule", "The undercut in the three-cut method is there to stop the falling limb tearing bark down the trunk.", PMT),
    ("F098", "PRU", "types of pruning cuts and methods", "definition", "Cleaning is the removal of dead, dying, diseased, weakly attached and low-vigor branches from the crown.", PMT),
    ("F099", "PRU", "types of pruning cuts and methods", "definition", "Raising is the removal of lower branches to give clearance for buildings, vehicles, people and views.", PMT),
    ("F100", "PRU", "types of pruning cuts and methods", "number", "A reduction cut shortens a limb back to a lateral branch that is at least one-third the diameter of the stem being cut.", PMT),
    ("F101", "PRU", "types of pruning cuts and methods", "definition", "A thinning cut removes a branch at its point of origin, and a heading cut removes only the end portion of a branch.", NC11),
    ("F102", "PRU", "types of pruning cuts and methods", "definition", "Pollarding is a training system in which all of the previous year's shoots are cut back each year to the same points.", USFS),
    ("F103", "PRU", "types of pruning cuts and methods", "rule", "USFS: crown reduction is a method of last resort and should not be used on a tree with a pyramidal, excurrent form.", USFS),
    ("F104", "PRU", "types of pruning cuts and methods", "number", "USFS: after crown raising, the living crown should still make up at least two-thirds of the tree's total height.", USFS),
    ("F105", "PRU", "pruning objectives, amount and timing", "number", "ISA: as a general rule remove no more than 25 percent of the crown at one time, and less than that on a mature tree.", PMT),
    ("F106", "PRU", "pruning objectives, amount and timing", "condition", "Oak wilt can spread through fresh pruning wounds, so susceptible oaks are not pruned during the active transmission period.", PMT),
    ("F107", "PRU", "pruning objectives, amount and timing", "condition", "Maples and birches may bleed sap when pruned in early spring; the bleeding is of little consequence to the tree.", PMT),
    ("F108", "PRU", "pruning objectives, amount and timing", "rule", "Trees that flower in spring are pruned right after they flower; trees that flower in summer or fall are pruned in the dormant season.", USFS),
    ("F109", "PRU", "pruning objectives, amount and timing", "rule", "Growth and wound closure are greatest when pruning is done just before the spring growth flush, and heavy pruning just after the flush should be avoided.", PMT),
    ("F111", "PRU", "pruning objectives, amount and timing", "condition", "Fire blight is a bacterial disease that pruning can spread, so susceptible trees are pruned in the dormant season.", USFS),
    ("F113", "PRU", "structural pruning of young trees", "rule", "When a young tree has two competing leaders, remove or cut back the weaker one so a single central leader remains.", NC11),
    ("F114", "PRU", "structural pruning of young trees", "rule", "Leaving small temporary branches along a young trunk for a few years builds trunk taper and shades the bark from sunscald.", USFS),
    ("F115", "PRU", "structural pruning of young trees", "rule", "A branch whose diameter is less than half that of the trunk where it joins is more strongly attached than a branch more than half the trunk's size.", NC11),
    ("F116", "PRU", "structural pruning of young trees", "rule", "Permanent scaffold branches are chosen so they are spaced apart up the trunk and spread around it, not clustered at one point.", NC11),
    ("F117", "PRU", "harmful pruning practices", "definition", "Topping is the indiscriminate cutting of branches back to stubs or to laterals too small to take over as the leader.", TOP),
    ("F118", "PRU", "harmful pruning practices", "sign", "A topped tree sends up many fast-growing shoots below each cut; they are anchored only in the outer layers of wood, so they are weakly attached.", TOP),
    ("F119", "PRU", "harmful pruning practices", "condition", "Topping strips the crown that shaded the bark, so the exposed branches and trunk can sunburn, which leads to cankers and decay.", TOP),
    ("F120", "PRU", "harmful pruning practices", "definition", "Lion tailing is stripping the inner and lower lateral branches so foliage is left only at the branch ends; it concentrates weight at the ends.", TRA),
    ("F121", "PRU", "harmful pruning practices", "definition", "Epicormic shoots growing on stems and branches are called water sprouts, and those growing from the base of the tree are called suckers.", USFS),
    ("F122", "PRU", "pruning tools and wound treatment", "rule", "Wound dressings do not reduce decay or speed closure and are not recommended as a routine treatment for pruning cuts.", PMT),
    ("F123", "PRU", "pruning tools and wound treatment", "condition", "USFS: the one case for a wound dressing is an oak or elm wounded during the period when oak wilt or Dutch elm disease is being spread by insects, and it is applied immediately.", USFS),
    ("F124", "PRU", "pruning tools and wound treatment", "number", "USFS: disinfect pruning tools in 70 percent denatured alcohol, or in household bleach mixed 1 part to 9 parts water, for 1 to 2 minutes; bleach corrodes metal.", USFS),
    ("F125", "PRU", "pruning tools and wound treatment", "rule", "Bypass pruners, whose blades pass like scissors, are preferred over anvil pruners because they crush less tissue.", USFS),

    # ---------- DIA: Diagnosis and Treatment ----------
    ("F126", "DIA", "diagnosis, signs and symptoms", "definition", "A symptom is the plant's visible response, such as wilting or yellowing; a sign is the causal agent itself or its physical evidence, such as a conk, fungal threads or frass.", NC5),
    ("F127", "DIA", "diagnosis, signs and symptoms", "sequence", "The first steps in diagnosing a plant problem are to identify the plant and then to find out what is normal for that species.", NC7),
    ("F128", "DIA", "diagnosis, signs and symptoms", "sign", "Damage that appears uniformly, on all parts and all at about the same time, points to a nonliving cause; damage that starts in a spot and spreads over time points to a living pest or pathogen.", NC7),
    ("F129", "DIA", "diagnosis, signs and symptoms", "sign", "When unrelated plant species in the same spot are all damaged, suspect an environmental or cultural cause before a pest or disease.", NC7),
    ("F130", "DIA", "diagnosis, signs and symptoms", "sign", "ISA lists four things to check when inspecting a mature tree for vitality: new leaves or buds, leaf size, twig growth, and absence of crown dieback.", MTC),
    ("F131", "DIA", "diagnosis, signs and symptoms", "definition", "Chlorosis is the yellowing of tissue that is normally green, and necrosis is the death of tissue.", NC5),
    ("F134", "DIA", "insects and mites", "sign", "Insects with piercing-sucking mouthparts cause stippling, yellowing and distorted growth; chewing insects leave holes or missing tissue.", NC4),
    ("F135", "DIA", "insects and mites", "sign", "Sap feeders such as aphids and soft scales excrete sticky honeydew, and black sooty mold then grows on it.", NC4),
    ("F136", "DIA", "insects and mites", "sign", "Borers leave holes in the bark with frass, sawdust or pitch at the hole or at the foot of the trunk.", NC4),
    ("F137", "DIA", "insects and mites", "rule", "Most leaf galls are cosmetic and do not usually kill a healthy plant.", NC4),
    ("F138", "DIA", "diseases", "rule", "An infectious disease develops only when a pathogen, a susceptible host and a favorable environment are present together, the disease triangle.", NC5),
    ("F139", "DIA", "diseases", "definition", "A canker is a sharply defined dead area on a woody stem or branch; a blight is the rapid, extensive death of tissue.", NC5),
    ("F140", "DIA", "diseases", "sign", "Vascular wilts such as Dutch elm disease, oak wilt and verticillium wilt show darkened streaks in the conducting tissue when a wilted branch is cut.", NC5),
    ("F141", "DIA", "diseases", "rule", "Bacteria cannot break through an intact cuticle; they get in through wounds and natural openings and can be carried from tree to tree on pruning tools.", NC5),
    ("F142", "DIA", "diseases", "rule", "A virus spreads through the whole plant and cannot be cured; viruses are passed on mainly by insect and mite vectors and by vegetative propagation.", NC5),
    ("F143", "DIA", "diseases", "condition", "Most fungal spores need a film of free water for a time before they can germinate, which is why wet foliage favors leaf diseases.", NC5),
    ("F144", "DIA", "abiotic disorders", "sign", "Browning that starts at the leaf margins, scorch, points to water stress or to excess soluble salts.", NC7),
    ("F145", "DIA", "abiotic disorders", "condition", "Waterlogged soil kills roots for lack of oxygen, so a flooded tree can show the same wilting as a tree short of water.", NC5),
    ("F146", "DIA", "abiotic disorders", "sign", "A trunk that enters the ground straight like a pole with no flare, together with small leaves, dead twigs and suckers, suggests the tree was planted too deep or has had fill placed over its roots.", NC11),
    ("F147", "DIA", "abiotic disorders", "sign", "Lightning damage typically shows as a line of bark blown off and sapwood damaged along the trunk, often in a spiral.", TRA),
    ("F148", "DIA", "abiotic disorders", "sign", "Root damage from trenching shows as decline in the trees along a line that follows the trench.", NC7),
    ("F149", "DIA", "plant health care and IPM", "definition", "Integrated pest management aims to keep pests below a damaging level, not to wipe them out, by combining cultural, mechanical, biological and chemical controls.", NC8),
    ("F150", "DIA", "plant health care and IPM", "sequence", "The steps of integrated pest management in order are: monitor, identify, assess against a threshold, implement a control, and evaluate the result.", NC8),
    ("F151", "DIA", "plant health care and IPM", "definition", "An action threshold is the level of pests or damage at which control is justified; below it nothing is done.", NC8),
    ("F152", "DIA", "plant health care and IPM", "rule", "In integrated pest management a pesticide is the last choice, used after other methods have failed, and only a product labeled for both the pest and the plant.", NC8),
    ("F154", "DIA", "plant health care and IPM", "condition", "Bacillus thuringiensis (Bt) works best on young caterpillars, so the spray is timed for when the larvae are still small.", NC8),

    # ---------- CON: Trees and Construction ----------
    ("F155", "CON", "tree protection zones and barriers", "number", "Purdue Extension sets the protected root zone radius at 1.5 feet for each inch of trunk diameter at breast height, so a 16-inch tree is fenced 24 feet out from the trunk.", PUR),
    ("F156", "CON", "tree protection zones and barriers", "number", "NC State Extension sets the tree protection zone radius at a minimum of 1.25 feet for each inch of trunk diameter, so a 12-inch tree needs at least 15 feet.", AG685),
    ("F157", "CON", "tree protection zones and barriers", "rule", "Tree protection fencing goes up before any clearing, deliveries or other construction activity starts on the site.", AG685),
    ("F158", "CON", "tree protection zones and barriers", "rule", "Nothing is stored inside the tree protection zone: no materials, equipment, soil piles or chemicals.", PUR),
    ("F159", "CON", "tree protection zones and barriers", "rule", "A barrier placed only around the trunk does not protect a tree's roots; the fence has to enclose the root zone.", NC11),
    ("F161", "CON", "grade changes, compaction and trenching", "number", "Purdue Extension: as little as 2 inches of fill soil spread over a tree's root zone can lead to its death.", PUR),
    ("F163", "CON", "grade changes, compaction and trenching", "rule", "Where a utility line has to cross a root zone, tunneling under the roots does less harm than an open trench, and several utilities should share one route.", AG685),
    ("F164", "CON", "grade changes, compaction and trenching", "number", "NC State Extension: never trench closer to a tree than 3 times its trunk diameter, and preferably no closer than 5 times.", AG685),
    ("F165", "CON", "grade changes, compaction and trenching", "number", "Purdue Extension: keep vehicles to marked access paths covered with at least 6 inches of hardwood mulch to limit soil compaction.", PUR),
    ("F166", "CON", "grade changes, compaction and trenching", "sequence", "Purdue Extension: when roots must be cut, make clean cuts, backfill within an hour, and water the tree within 24 hours.", PUR),
    ("F167", "CON", "grade changes, compaction and trenching", "condition", "Washing out concrete equipment near trees is prohibited because cement products are high in pH and change the soil chemistry.", PUR),
    ("F168", "CON", "grade changes, compaction and trenching", "number", "Purdue Extension: no more than 25 percent of the roots inside the protected root zone should be damaged.", PUR),
    ("F171", "CON", "construction planning and roles", "rule", "Not every tree on a site should be saved: trees in decline, badly damaged by insects, disease or storms, or likely to become a hazard are removed before construction.", PUR),
    ("F173", "CON", "treating construction damage", "rule", "After root loss from construction, the crown is generally not pruned back to compensate for the lost roots.", TDC),
    ("F174", "CON", "treating construction damage", "rule", "Fertilization is limited straight after construction damage, and any nitrogen applied later is based on a soil or foliar analysis.", TDC),
    ("F175", "CON", "treating construction damage", "rule", "On a fresh trunk wound, remove loose bark and trim jagged edges without cutting into living tissue.", TDC),
    ("F176", "CON", "treating construction damage", "rule", "A construction-damaged tree is watered with a long, slow soak over the whole root zone, not with frequent shallow watering.", TDC),
    ("F177", "CON", "treating construction damage", "condition", "Decline from construction damage can take years to show, so the trees are monitored for several years after the work ends.", PUR),
    ("F178", "CON", "treating construction damage", "sign", "Early signs of construction damage are smaller or fewer leaves, dieback in the crown and fall color that comes early.", TDC),

    # ---------- RSK: Tree Risk ----------
    ("F179", "RSK", "levels of risk assessment", "definition", "ISA's three levels of tree risk assessment are Level 1 limited visual, Level 2 basic, and Level 3 advanced.", TRA),
    ("F180", "RSK", "levels of risk assessment", "role", "The ISA Basic Tree Risk Assessment Form is designed for a Level 2 basic assessment.", TRA),
    ("F181", "RSK", "levels of risk assessment", "condition", "When a basic assessment cannot settle the question, the assessor marks the data as preliminary and recommends an advanced assessment.", TRA),
    ("F182", "RSK", "levels of risk assessment", "number", "The time frame over which likelihood of failure is judged in a basic assessment is typically one to five years.", TRA),
    ("F183", "RSK", "likelihood, consequences and risk rating", "sequence", "ISA's categories for likelihood of failure, from lowest to highest, are improbable, possible, probable and imminent.", TRA),
    ("F184", "RSK", "likelihood, consequences and risk rating", "sequence", "ISA's categories for likelihood of impacting a target, from lowest to highest, are very low, low, medium and high.", TRA),
    ("F185", "RSK", "likelihood, consequences and risk rating", "sequence", "ISA's categories for consequences of failure, from lowest to highest, are negligible, minor, significant and severe.", TRA),
    ("F186", "RSK", "likelihood, consequences and risk rating", "rule", "In ISA's likelihood matrix an imminent failure with a high likelihood of impact is rated very likely, and a probable failure with a high likelihood of impact is rated likely.", TRA),
    ("F187", "RSK", "likelihood, consequences and risk rating", "rule", "In ISA's likelihood matrix a possible failure is rated somewhat likely only when the likelihood of impact is high; with any lower likelihood of impact it is unlikely.", TRA),
    ("F188", "RSK", "likelihood, consequences and risk rating", "rule", "In ISA's risk rating matrix only a very likely failure and impact with severe consequences is rated extreme; likely with severe consequences is rated high.", TRA),
    ("F189", "RSK", "likelihood, consequences and risk rating", "rule", "In ISA's risk rating matrix an unlikely failure and impact is rated low risk whatever the consequences would be.", TRA),
    ("F190", "RSK", "likelihood, consequences and risk rating", "rule", "In ISA's risk rating matrix a somewhat likely failure and impact with severe consequences is rated moderate risk.", TRA),
    ("F191", "RSK", "likelihood, consequences and risk rating", "rule", "The overall risk rating of a tree is the highest rating found among all the failure and target combinations assessed.", TRA),
    ("F192", "RSK", "structural defects and conditions", "definition", "Codominant stems are two or more stems of about the same diameter arising from the same union.", TRA),
    ("F193", "RSK", "structural defects and conditions", "definition", "Included bark is bark that has become embedded inside a branch or stem union, which weakens the attachment.", TRA),
    ("F194", "RSK", "structural defects and conditions", "sign", "Soil cracking or lifting of the root plate shows the tree is moving in the ground and warns of root failure, most of all on a leaning tree.", RTR),
    ("F195", "RSK", "structural defects and conditions", "sign", "A conk or mushroom on the trunk or a branch is a definite indicator of decay; mushrooms in the turf or mulch away from the trunk may or may not be linked to root decay.", TRA),
    ("F196", "RSK", "structural defects and conditions", "sign", "A lean is called corrected when the newer growth at the top has grown back toward vertical.", TRA),
    ("F197", "RSK", "structural defects and conditions", "number", "Live crown ratio is the height of the live crown divided by the total height of the tree, multiplied by 100.", TRA),
    ("F199", "RSK", "targets and mitigation", "definition", "In tree risk assessment a target is a person, a piece of property or an activity that the tree or a part of it could strike or disrupt.", TRA),
    ("F200", "RSK", "targets and mitigation", "sequence", "ISA's occupancy rates for a target zone, from lowest to highest, are rare, occasional, frequent and constant.", TRA),
    ("F201", "RSK", "targets and mitigation", "condition", "Dead or brittle branches can shatter and fly on impact, so a target can be struck out to about 1.5 times the tree's height.", TRA),
    ("F203", "RSK", "targets and mitigation", "definition", "Residual risk is the risk that remains after mitigation; it is recorded as none only where the whole tree is to be removed.", TRA),
    ("F205", "RSK", "roles and reporting in risk assessment", "role", "The client of a tree risk assessment is typically the tree risk manager, and responsibility for the safety of a tree rests with its owner.", TRA),
    ("F207", "RSK", "roles and reporting in risk assessment", "number", "In the United States trunk diameter is measured at breast height, 4.5 feet (1.37 m) above the ground.", TRA),

    # ---------- SAF: Safe Work Practices ----------
    ("F209", "SAF", "personal protective equipment", "rule", "OSHA 1910.266: a chain-saw operator on the ground wears cut-resistant leg protection covering each leg from the top of the thigh to the top of the boot.", R266),
    ("F211", "SAF", "personal protective equipment", "rule", "OSHA 1910.266: face protection is required where there is a risk of facial injury, such as when feeding a chipper, and a face shield that covers the eyes as well removes the need for separate eye protection.", R266),
    ("F212", "SAF", "personal protective equipment", "rule", "OSHA 1910.266: a chain-saw operator's boots must be of cut-resistant material that protects against contact with a running saw.", R266),
    ("F213", "SAF", "electrical hazards", "number", "OSHA 1910.269: a second line-clearance tree trimmer must be within normal voice range when a trimmer has to come closer than 10 feet (3.05 m) to a conductor energized at more than 750 volts.", R269),
    ("F214", "SAF", "electrical hazards", "rule", "OSHA 1910.269: before line-clearance work starts, the nominal voltage of the lines is determined.", R269),
    ("F215", "SAF", "electrical hazards", "rule", "OSHA 1910.269: a branch that is touching a line, or is inside the minimum approach distance, is removed with insulating equipment.", R269),
    ("F217", "SAF", "electrical hazards", "number", "OSHA 1910.269: line-clearance tree trimming is tree work within 10 feet of lines at 50 kV or less, with 4 inches added for every 10 kV above 50 kV.", R269),
    ("F218", "SAF", "electrical hazards", "condition", "OSHA 1910.269: a climbing rope that is wet or contaminated so that it could conduct may not be used near exposed energized lines.", R269),
    ("F219", "SAF", "chain saws, chippers and stump cutters", "rule", "OSHA: drop-starting a chain saw is prohibited; the saw is started on the ground or where it is otherwise firmly supported.", R266),
    ("F220", "SAF", "chain saws, chippers and stump cutters", "number", "OSHA 1910.266: a chain saw is fueled at least 10 feet (3 m) from any open flame or ignition source and started at least 10 feet from the fueling area.", R266),
    ("F221", "SAF", "chain saws, chippers and stump cutters", "number", "OSHA 1910.269: a power saw weighing more than 15 pounds (6.8 kg) that is used in a tree must be supported by a separate line, unless the work is from an aerial lift.", R269),
    ("F222", "SAF", "chain saws, chippers and stump cutters", "rule", "OSHA 1910.266: a chain saw is started with its chain brake engaged.", R266),
    ("F223", "SAF", "chain saws, chippers and stump cutters", "number", "OSHA 1910.266: a chain saw is shut off or its chain brake is engaged whenever it is carried farther than 50 feet (15.2 m), or any distance over hazardous footing.", R266),
    ("F224", "SAF", "chain saws, chippers and stump cutters", "rule", "OSHA 1910.266: a chain saw is held with both hands and is never used to cut directly overhead.", R266),
    ("F226", "SAF", "chain saws, chippers and stump cutters", "rule", "OSHA 1910.269: a trailer chipper that has been unhitched from its truck is chocked or otherwise secured, and its access panels stay closed and secured while it runs.", R269),
    ("F227", "SAF", "climbing and ropes", "number", "OSHA 1910.269: a climbing rope must be at least 12 mm (half an inch) in diameter with a minimum breaking strength of 10.2 kN (2,300 pounds).", R269),
    ("F229", "SAF", "climbing and ropes", "rule", "OSHA 1910.269: a climber working above the ground in a tree is tied in with a climbing rope and safety saddle, except while ascending into the tree.", R269),
    ("F230", "SAF", "climbing and ropes", "rule", "OSHA 1910.269: a damaged climbing rope may not be repaired by splicing, and ropes are stored away from cutting edges, chemicals, gasoline and oil.", R269),
    ("F231", "SAF", "rigging and felling", "rule", "OSHA 1910.266: the retreat path is planned and cleared before the first cut and runs diagonally away from the line along which the tree is expected to fall.", R266),
    ("F232", "SAF", "rigging and felling", "rule", "OSHA 1910.266: with a conventional notch the backcut is made above the level of the horizontal face cut, which leaves a step that stops the butt kicking back.", R266),
    ("F233", "SAF", "rigging and felling", "rule", "The backcut stops short of the notch so that a strip of hinge wood holds the tree to the stump and steers it through most of its fall.", R266),
    ("F234", "SAF", "rigging and felling", "definition", "The undercut is the notch cut into the side of the tree facing the fall; it guides the direction of fall and prevents the trunk splitting.", R266),
    ("F235", "SAF", "rigging and felling", "number", "OSHA 1910.266: nobody approaches closer than two tree lengths to a feller until the feller has acknowledged that it is safe.", R266),
    ("F236", "SAF", "rigging and felling", "rule", "OSHA 1910.266: domino felling, cutting several trees partway and knocking them down with another, is prohibited.", R266),
    ("F237", "SAF", "rigging and felling", "definition", "A lodged tree is one hung up against another tree or object so it cannot fall to the ground; a spring pole is a tree or limb bent under tension by the weight of something else.", R266),
    ("F238", "SAF", "rigging and felling", "condition", "OSHA 1910.269: a second line-clearance tree trimmer is also required whenever branches or limbs have to be roped away from energized conductors.", R269),
    ("F240", "SAF", "job briefing, work zone and emergencies", "sequence", "OSHA 1910.269: a job briefing covers the hazards of the job, the work procedures, any special precautions, energy-source controls, and the personal protective equipment needed.", C269),
    ("F241", "SAF", "job briefing, work zone and emergencies", "condition", "OSHA 1910.269: one briefing at the start of the day is enough for repetitive, similar jobs, but another is held if conditions change in a way that affects safety.", C269),
    ("F242", "SAF", "job briefing, work zone and emergencies", "number", "OSHA 1910.269: field crews of two or more need at least two people trained in first aid, though one is enough for line-clearance tree crews if every new employee is trained within 3 months of hire.", C269),
    ("F243", "SAF", "job briefing, work zone and emergencies", "rule", "OSHA 1910.266: every employee, supervisors included, holds current first-aid and CPR training, and a first-aid kit is kept at each site where trees are being cut.", R266),
    ("F244", "SAF", "job briefing, work zone and emergencies", "rule", "OSHA 1910.266: when noise or distance prevents clear speech, the crew uses hand signals, whistles, horns or radios; revving a chain saw is not an acceptable signal.", R266),

    # ---------- URB: Urban Forestry ----------
    ("F250", "URB", "inventories, diversity and management plans", "number", "Santamour's 10-20-30 formula: an urban forest should hold no more than 10 percent of any one species, 20 percent of any one genus and 30 percent of any one family.", GAL),
    ("F252", "URB", "inventories, diversity and management plans", "rule", "A street tree inventory records, for each tree, its location, species, trunk diameter and condition, plus site limits such as overhead utility lines and sidewalks.", GAL),
    ("F253", "URB", "inventories, diversity and management plans", "condition", "Most serious pests attack one species, genus or family, so a street tree population dominated by one of them, as American elm was before Dutch elm disease, can be lost together.", GAL),
    ("F254", "URB", "inventories, diversity and management plans", "condition", "A healthy urban tree population has many more young trees than old ones; when most trees are the same age, many fail within a few years of each other with no canopy coming up behind them.", WDNR),
    ("F255", "URB", "inventories, diversity and management plans", "number", "Wisconsin DNR's stricter 20-10-5 planting rule: no more than 20 percent from one family, 10 percent from one genus and 5 percent from one species.", WDNR),
    ("F256", "URB", "tree value and community tree programs", "rule", "ISA: the value of an individual tree depends on its size, condition and function, and in general the larger the tree the greater its value.", BEN),
    ("F257", "URB", "tree value and community tree programs", "rule", "A young replacement tree gives only a small part of the benefits of the mature tree it replaces, so routine care that extends the life of large trees gives the better return.", BEN),
    ("F258", "URB", "tree value and community tree programs", "rule", "An approved tree list on its own does not secure diversity, because it puts no limit on how many of each listed species may be planted.", GAL),
    ("F259", "URB", "tree value and community tree programs", "condition", "Street trees live shorter lives than trees in open ground because of compacted soil, limited rooting volume, paved surfaces, reflected heat and pollution.", GAL),
    # Added after the fact gate emptied "benefits of trees" (2026-12-07); ids F260 on.
    ("F260", "URB", "benefits of trees", "number", "U.S. Department of Energy: for the most wind protection, a windbreak of trees with low-growing branches is planted about two to five times the trees' mature height away from the house.", DOE),
    ("F261", "URB", "benefits of trees", "rule", "U.S. Department of Energy: tall deciduous trees with high, spreading branches go on the south side of a house to shade the roof in summer, while trees with branches low to the ground go on the west side, where the afternoon sun is the problem.", DOE),
]

FACTS = [(fid, seg, typ, text, tag) for fid, seg, _topic, typ, text, tag in _ROWS]
TOPICS = {fid: topic for fid, _seg, topic, _typ, _text, _tag in _ROWS}
