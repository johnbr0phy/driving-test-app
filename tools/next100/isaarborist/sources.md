# ISA Certified Arborist exam: sources

Every question in this bank is original. Nothing is taken from an official, sample, past or
commercial question, and no ISA study guide question, practice test or prep-site item was read.

Researched 2026-12-07. Ten web searches were used (the task's limit); everything else was reached by
links from the pages fetched.

The exam is current: the Program Guide was revised in August 2025, the outline is the one based on
the 2022 job task analysis, and neither document gives a retirement or replacement date.

## Exam owner, outline and format

- **ISA Certified Arborist Examination Outline** (International Society of Arboriculture, "Based on
  Job Task Analysis 2022"),
  https://www.isa-arbor.com/Portals/0/Assets/PDF/Certification-Applications/Cert-Exam-Outline-CA.pdf
  fetched 2026-12-07. Gave: the ten domains and their weights (Tree Biology 11%, Tree Identification
  and Selection 9%, Soil Management 7%, Installation and Establishment 9%, Pruning 14%, Diagnosis and
  Treatment 9%, Trees and Construction 9%, Tree Risk 11%, Safe Work Practices 15%, Urban Forestry 6%)
  and the task, knowledge and skill statements under each, which are the basis of `topics.json`. It
  names the standards the exam draws on (ANSI A300, ANSI Z133, ANSI Z60.1, ISA Best Management
  Practices).
- **ISA Certified Arborist Program Guide, revised August 2025**,
  https://www.isa-arbor.com/portals/0/assets/pdf/certification-applications/cert-application-certified-arborist.pdf
  fetched 2026-12-07. Gave: 200 multiple-choice questions, four options, one correct; 3.5 hours; 20
  of the 200 are unscored pretest questions; passing score 76 percent (may change with a new job task
  analysis); the same ten domain weights; eligibility routes (three years of full-time experience, or
  degree plus experience); computer-based delivery at Pearson VUE or paper-based through ISA
  partners; results; retake after 30 days; three-year term, renewal by 30 CEUs or retaking the exam.
  Used only for the spec (facts box, landing, FAQs). No format fact is used in a question.

Blueprint: the weights scaled to 50 questions give BIO 6, IDS 4, SOI 3, INS 4, PRU 7, DIA 5, CON 4,
RSK 6, SAF 8, URB 3 (the working is in `spec.json`, `blueprintComment`).

## ISA's own public material

All are ISA consumer brochures on treesaregood.org (copyright 2021 ISA unless noted), fetched
2026-12-07.

- **Pruning Mature Trees**, https://www.treesaregood.org/Portals/0/TreesAreGood_Pruning%20Mature%20Trees_0721_1.pdf
  Gave: reasons to prune, cleaning, raising, reduction, the one-third lateral rule, the 25 percent
  guide, the three-cut method, cuts at the branch collar, timing, oak wilt, bleeding, wound dressings.
- **Mature Tree Care**, https://www.treesaregood.org/Portals/0/TreesAreGood_Mature%20Tree%20Care_0721.pdf
  Gave: the four vitality checks, soil tests before fertilizing, pH, treating compacted soil, mulch.
- **Why Topping Hurts Trees**, https://www.treesaregood.org/Portals/0/TreesAreGood_Why%20Topping%20Hurts_0321.pdf
  Gave: the definition of topping, the weak shoots, sunburn and decay that follow, the alternative.
- **Recognizing Tree Risk**, https://www.treesaregood.org/Portals/0/TreesAreGood_Recognizing%20Tree%20Risk_0721.pdf
  Gave: owner responsibility, defects to look for, soil cracking and lean, cabling and bracing limits.
- **Buying High-Quality Trees**, https://www.treesaregood.org/Portals/0/TreesAreGood_Buying%20High%20Quality%20Trees_0721_1.pdf
  Gave: bare-root, balled-and-burlapped and container stock, root ball size, trunk flare, circling roots.
- **New Tree Planting**, https://www.treesaregood.org/Portals/0/TreesAreGood_New%20Tree%20Planting_0621.pdf
  Gave: planting season, 811, hole width and depth, trunk flare, wire baskets, backfill, staking,
  mulch, watering, transplant shock, root depth.
- **Proper Mulching Techniques**, https://www.treesaregood.org/Portals/0/TreesAreGood_Proper%20Mulch%20Tech_0321.pdf
  Gave: depths for fine and coarse mulch, less mulch on poorly drained sites, mulch volcanoes.
  Re-read 2026-12-07 (source check) in two older ISA editions of the same brochure, because the
  2021 PDF does not open as text: the 2011 edition ("©2011 (1998, 2004) International Society of
  Arboriculture", copy at https://www.lewisburgborough.org/wp-content/uploads/Proper-Mulching-Techniques.pdf)
  and the earlier edition (copy at
  https://sswm.info/sites/default/files/reference_attachments/ISA%202005%20Proper%20Mulching%20Techniques.pdf).
  Both say: 2 to 4 inches on well-drained sites and less if poorly drained (no inch figure for wet
  soil); on wet soils deep mulch can lead to excess moisture in the root zone and cause root rot;
  mulch piled against the trunk can stress stem tissues and may lead to insect and disease
  problems; mulch piled high against young trees may shelter rodents that chew the bark and can
  girdle the tree. Neither edition mentions stem girdling roots or a 2-inch limit on wet soil, so
  F067 and F069 were corrected and ISAARB-SOI-011 and ISAARB-SOI-012 now ask about root rot and
  rodents. Copies at seattle.gov and mcbhawaii.marines.mil returned 403.
- **Treatment of Trees Damaged by Construction**, https://www.treesaregood.org/Portals/0/TreesAreGood_Treatment%20of%20Trees%20Damaged%20by%20Construction_0721.pdf
  Gave: kinds of damage, aeration, fertilizer cautions, no canopy reduction for root loss, trunk
  wounds, watering, symptoms and slow decline.
- **Benefits of Trees**, https://www.treesaregood.org/Portals/0/TreesAreGood_Benefits%20of%20Trees_0321_1.pdf
  Gave: the four groups of benefits, shade and windbreaks, stormwater, heat islands, what gives a
  tree its value. Its property-value percentage is left out.
- **Consumer Guide to Home Landscaping** (U.S. Department of Energy, Energy Saver, DOE/EE-2473,
  August 2021), https://www.energy.gov/sites/default/files/2021-08/ES-Landscaping_081721.pdf
  fetched 2026-12-07 (found by one more web search after the fact gate cut every "benefits of
  trees" fact as common sense). Gave: windbreak trees planted two to five times their mature height
  from the house, tall deciduous trees on the south side for roof shade and low-branched trees on
  the west side for afternoon sun (facts F260 and F261, which name the Department in the fact).
- **Don't Plant and Run** (ISA press release, May 2012), https://www.treesaregood.org/portals/0/docs/newsroom/DontPlantRun_May12.pdf
  Gave: how to stake (one or two stakes, wide flexible tie, low on the trunk).
  Source check 2026-12-07: the press release was not reopened (no search returned it). The tie
  position was confirmed instead in ISA's 2011 New Tree Planting brochure ("©2011 (1998, 2004)
  International Society of Arboriculture", copy at
  https://www.cityofboise.org/media/4244/new_treeplanting.pdf), which says one or two stakes with a
  wide, flexible tie material on the lower half of the tree hold it upright while still allowing
  movement. ISAARB-INS-012 now names the 2012 advice in the stem and no longer states a stake count.
- **Brochure index**, https://www.treesaregood.org/shop/brochures fetched 2026-12-07. Listed the 21
  brochures; only the ones above were reached as free PDFs.
- **Using the ISA Basic Tree Risk Assessment Form** (ISA, 2025),
  https://www.isa-arbor.com/Portals/0/Assets/PDF/Certification-Applications/ISA-Basic-Tree-Risk-Assessment-Form-Instructions.pdf
  fetched 2026-12-07. Gave: the three levels of assessment, time frame, targets and occupancy rates,
  the categories for likelihood of failure, likelihood of impact and consequences, both matrices,
  the risk ratings, overall and residual risk, and the form's definitions (codominant stems, included
  bark, live crown ratio, response growth, lion tailing, corrected lean, lightning damage).

## Standards, law and public reference texts

- **USDA Forest Service, How to Prune Trees** (NA-FR-01-95, revised August 2012),
  https://www.fs.usda.gov/nrs/pubs/na/NA-FR-01-95-Rev-2012.pdf fetched 2026-12-07. Gave: excurrent
  and decurrent form, branch collar and branch bark ridge, where the cut goes, woundwood after good
  and bad cuts, union shape, crown raising and reduction limits, pollarding, timing by flowering,
  fire blight, the order of pruning objectives, tool choice and disinfection, the wound dressing
  exception, water sprouts and suckers.
- **Shigo and Marx, Compartmentalization of Decay in Trees** (USDA Forest Service, Agriculture
  Information Bulletin 405, 1977), full text at
  https://archive.org/stream/compartmentaliza00shig/compartmentaliza00shig_djvu.txt fetched
  2026-12-07. Gave: the CODIT model, Walls 1 to 4, which are weakest and strongest, the barrier zone.
  The Forest Service copy (https://research.fs.usda.gov/download/treesearch/4425.pdf) was too large
  to fetch and a University of Minnesota copy returned 403.
- **OSHA 29 CFR 1910.269, Electric power generation, transmission and distribution**,
  https://www.osha.gov/laws-regs/regulations/standardnumber/1910/1910.269 (paragraphs (b) first aid
  and (c) job briefing) and https://www.osha.gov/laws-regs/regulations/standardnumber/1910/1910.269_2
  (paragraph (r), line-clearance tree trimming), fetched 2026-12-07. Gave: the second trimmer rule,
  voltage, insulating equipment, weather, brush chippers, power saws, climbing rope, tie-in, the
  10-foot definition of line-clearance work, job briefing content, first-aid staffing.
- **OSHA 29 CFR 1910.266, Logging operations**,
  https://www.osha.gov/laws-regs/regulations/standardnumber/1910/1910.266 fetched 2026-12-07
  (reached from 1910.269(r), which cites it). Gave: protective equipment for chain-saw work,
  chain-saw starting, fueling and carrying, retreat path, undercut, backcut and hinge, two tree
  lengths, domino felling, lodged trees and spring poles, signals, weather, first aid and CPR.
- **NC State Extension Gardener Handbook** (AG-831, published February 2022), index
  https://content.ces.ncsu.edu/extension-gardener-handbook fetched 2026-12-07, and these chapters:
  https://content.ces.ncsu.edu/extension-gardener-handbook/1-soils-and-plant-nutrients (texture,
  pore space, field capacity, compaction, pH, CEC, nutrients, fertilizer grade),
  https://content.ces.ncsu.edu/extension-gardener-handbook/3-botany (names, plant groups, tissues,
  buds, leaves, roots, photosynthesis, respiration, transpiration, hormones, dormancy, flowers, fruit),
  https://content.ces.ncsu.edu/extension-gardener-handbook/4-insects (body plan, metamorphosis,
  mouthparts and damage, honeydew, borers, galls),
  https://content.ces.ncsu.edu/extension-gardener-handbook/5-diseases-and-disorders (disease
  triangle, signs and symptoms, pathogen groups, abiotic disorders),
  https://content.ces.ncsu.edu/extension-gardener-handbook/7-diagnostics (steps, living against
  nonliving patterns),
  https://content.ces.ncsu.edu/extension-gardener-handbook/8-integrated-pest-management-ipm (IPM
  steps, thresholds, tactics),
  https://content.ces.ncsu.edu/extension-gardener-handbook/11-woody-ornamentals (site selection,
  hardiness zones, thinning and heading, training young trees, planting too deep),
  https://content.ces.ncsu.edu/extension-gardener-handbook/13-propagation (asexual propagation,
  grafting, scarification, stratification).
- **NC State Extension, Construction and Tree Protection** (AG-685, revised May 2024),
  https://content.ces.ncsu.edu/construction-and-tree-protection fetched 2026-12-07. Gave: the
  1.25 feet per inch protection zone, fencing before work starts, trenching distances, tunneling,
  the before, during and after steps.
- **Purdue Extension, Construction and Trees: Guidelines for Protection** (FNR-463-W, Lindsey
  Purcell, 2012), https://www.extension.purdue.edu/extmedia/fnr/fnr-463-w.pdf fetched 2026-12-07.
  Gave: the 1.5 feet per inch critical root radius, barriers and signs, access paths with mulch,
  storage and concrete washout bans, the 2 inches of fill warning, root cutting steps, the 25 percent
  root limit, the arborist's role, monitoring after the work.
- **Galvin, A Methodology for Assessing and Managing Biodiversity in Street Tree Populations**
  (Journal of Arboriculture 25(3), May 1999, an ISA journal; copy hosted by Maryland DNR),
  https://dnr.maryland.gov:443/forests/Documents/publications/mfa.pdf fetched 2026-12-07. Gave:
  Santamour's 10-20-30 formula, what a street tree inventory records, how inventory data are used,
  why monocultures fail, the limits of approved tree lists, site limits under utility lines.
- **Wisconsin DNR, Replanting with Diversity** (EAB Toolbox, 2018),
  https://dnr.wisconsin.gov/sites/default/files/topic/UrbanForests/EABToolbox_Diversity.pdf fetched
  2026-12-07. Gave: the 20-10-5 rule and the point about age distribution.

## Where sources differ

The fact names its source in each of these, and the question must too.

- Mulch depth: ISA's mulching brochure says 2 to 4 inches; ISA's planting brochure says 2 to 3 inches
  for a new tree. Only the 2 to 4 inch figure is used, with "ISA" in the fact.
- Protection zone radius: Purdue 1.5 feet per inch of trunk diameter, NC State 1.25 feet per inch
  minimum. Both are used, each under its publisher's name. ISA's own figure is in a paid Best
  Management Practices book.
- Species diversity: Santamour's 10-20-30 and Wisconsin DNR's 20-10-5, each under its name.
- When to start corrective pruning after planting: ISA's planting brochure says after a full season;
  ISA's 2012 press release says the second or third year. Only the brochure's wording is used.
- Staking: ISA's 2011 planting brochure and its 2012 press release say one or two stakes with a
  wide, flexible tie on the lower half of the tree; ISA's current New Tree Planting text says three
  stakes or an underground system give optimum support and gives no tie position. No stake count is
  asked; the tie position is asked as "ISA's 2012 staking advice".
- Rope and equipment figures come from OSHA and every such fact starts "OSHA 1910.269" or
  "OSHA 1910.266". ANSI Z133 sets its own figures, which were not read.

- Branch size against trunk size: NC State's handbook says a branch under half the trunk's diameter
  is more strongly attached; other guides give other ratios. ISAARB-PRU-021 names NC State.
- Order of IPM steps: lists differ between publishers. ISAARB-DIA-017 names NC State's list.
- What sets a tree's value: ISA's 2021 Benefits of Trees brochure says size, condition and function;
  older editions of the same brochure also list species. ISAARB-URB-009 names the 2021 brochure.

## Blind review settled 2026-12-07

Two web searches were used. One returned ISA's form instructions (URL above) with the time frame
"usually one to five years", which confirms F182 and the key of ISAARB-RSK-004 (kept unchanged). The
other returned copies of ISA's Benefits of Trees brochure: the current wording is "Individual trees
have value that is affected by size, condition, and function. In general, the larger the tree, the
greater the value" (quoted in a City of Carlsbad document, which returned 403 when fetched), and
older editions list "species, size, condition, and function". ISAARB-URB-009 keeps its key and now
names the 2021 brochure. ISAARB-CON-001, -006, -008, -009, -010 and -011 (Purdue FNR-463-W and
NC State AG-685 figures, each already under its publisher's name), ISAARB-SAF-019 (OSHA
1910.269(r), tie-in except while ascending), ISAARB-INS-008 and ISAARB-INS-012 were checked against
the entries above and kept unchanged. ISAARB-SOI-002, ISAARB-PRU-003 and ISAARB-PRU-021 were
reworded in plain words, same fact and key.

## Could not be confirmed

- **ANSI Z133** (safety requirements for arboricultural operations), **ANSI A300** (tree care
  standards), **ANSI Z60.1** (nursery stock) and the **ISA Best Management Practices** series are
  paid documents and were not read. No fact is attributed to them. Safe Work Practices facts
  therefore rest on the two OSHA rules, which bind US employers; climbing knots, rigging hardware,
  aerial lift and crane practice from Z133 are not covered.
- **Arborists' Certification Study Guide** (ISA) is a paid book and was not read.
- OSHA Tables R-5 to R-8 (minimum approach distances by voltage) were not on the pages read, so no
  distance from those tables is used.
- Tree appraisal methods (the Guide for Plant Appraisal is a paid book) and model tree ordinances:
  no free primary source was reached within the search limit. The planned topic "appraisal and tree
  ordinances" was renamed "tree value and community tree programs" in `topics.json` and holds only
  what ISA's Benefits of Trees brochure and the Galvin paper say.
- A New Jersey community forestry plan guideline returned 404, and a town management plan PDF could
  not be read as text; neither is used.

## Left out on purpose

- Fees (they change) and every eligibility detail beyond the FAQ summary.
- Property-value and energy-saving percentages in ISA's benefits brochure, and any single-study
  figure.
- State and local rules: licensing of tree workers, tree ordinances and pesticide applicator rules
  vary by state and town.
- Figures given by one extension source only as a regional rule of thumb (North Carolina planting
  dates, lime rates, watering volumes, branch angle percentages).
- Species-level pest and disease calendars, which differ by region.

## Question review, 2026-12-21

Rechecked the following items against the primary sources listed below.

- BMC Plant Biology 2024, Rhytidome- and cork-type barks of holm oak, cork oak and their hybrids (PMC11145776, version 1), read 2026-12-22. https://pmc-oa-opendata.s3.amazonaws.com/PMC11145776.1/PMC11145776.1.txt
  ISAARB-BIO-009

- Purdue Extension, Construction and Trees: Guidelines for Protection (FNR-463-W), read 2026-12-22. https://www.extension.purdue.edu/extmedia/fnr/fnr-463-w.pdf
  ISAARB-CON-005

- Scientific Reports 2017, Bark and wood tissues of American elm exhibit distinct responses to Dutch elm disease (PMC5540924, version 1), read 2026-12-22. https://pmc-oa-opendata.s3.amazonaws.com/PMC5540924.1/PMC5540924.1.txt
  ISAARB-DIA-011

- Oklahoma State University Extension, EPP-7602, Dutch Elm Disease and Its Control (2014), read 2026-12-22. https://pods.okstate.edu/fact-sheets/EPP-7602pod2014.pdf
  ISAARB-DIA-011

## Official recheck for 2027

- International Society of Arboriculture, ISA Certified Arborist Program Guide, revised August 2025, read 2027-01-01: 200 questions (20 pretest), 3.5 hours, 76%, ten domains 11/9/7/9/14/9/9/11/15/6%, 30-day retake wait. No change.
