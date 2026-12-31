# FE Industrial and Systems

All questions are original. This independent US practice bank is for the Fundamentals of Engineering examination in Industrial and Systems, in English. The year 2027 on the landing page identifies the practice year.

## Which specification applies

Checked 2026-12-31. The scope follows the July 2020 NCEES discipline specification reproduced in the Professional Engineers in California Government compilation, PDF pages 16-18. The dated discipline section and ranges agree with the December 31 scope screening. The earlier 2012 outline is excluded. California lists continuous FE computer testing on its 2026 and 2027 schedules. Texas confirms separate disciplines and Nebraska confirms year-round computer delivery. The schedules do not set the content ranges. No replacement date was identified in those materials.

Direct access to the examination administrator's site was unavailable. The public specification copy and the state boards are the evidence used here. The live owner bulletin and change notices were not independently reopened. Recheck for a new effective specification before changing this allocation. The six hours include a tutorial and an optional scheduled break. No separate testing time, passing percentage, fees, pass rates, state eligibility or licensing rules are assumed. Practice uses four shorter single-answer tests with raw scores. It does not reproduce the exam software, reference or any administered, recalled, commercial or sample item.

## Allocation

Normalize the 13 range midpoints by their sum, 126.5, and multiply by 50. Take floors and assign the remaining places in descending order of fractional remainder, with ties resolved in outline order. Economics and modeling receive the two remaining places among the tied 9-14 ranges. The 36 topics in `topics.json` cover the 200 distinct objectives.

| Domain | Published range | Per practice test | Pool |
| --- | --- | --- | --- |
| Mathematics | 6-9 | 3 | 12 |
| Engineering Sciences | 4-6 | 2 | 8 |
| Ethics and Professional Practice | 4-6 | 2 | 8 |
| Engineering Economics | 9-14 | 5 | 20 |
| Probability and Statistics | 10-15 | 5 | 20 |
| Modeling and Quantitative Analysis | 9-14 | 5 | 20 |
| Engineering Management | 8-12 | 4 | 16 |
| Manufacturing, Service, and Other Production Systems | 9-14 | 4 | 16 |
| Facilities and Supply Chain | 9-14 | 4 | 16 |
| Human Factors, Ergonomics, and Safety | 8-12 | 4 | 16 |
| Work Design | 7-11 | 4 | 16 |
| Quality | 9-14 | 4 | 16 |
| Systems Engineering, Analysis, and Design | 8-12 | 4 | 16 |

Training follows the outline in four groups of 48, 56, 48 and 48. The separate practice tests each have 50 questions.

## Boundaries for technical sources

Use NSPE conduct cases only when the code is identified. The ethics cases are independent of state sealing laws. Tax rates, operating costs and limits are hypothetical inputs. The August 2025 NIST manual supplies time-value formulas. The superseded 2022 update is listed only for its replacement notice.

Industrial hygiene uses physical relationships, given exposure values and the hierarchy of controls. No exposure limit, enforcement practice, foreign law or aviation requirement is presented as a general US industrial rule. Use FAA criteria by name where a design convention or percentile range matters. Systems engineering uses general methods, with no agency approvals, mission dates or NASA-specific lifecycle gates. Programming and optimization references support stable algorithmic behavior and mathematics only. Software versions, interface procedures and vendor settings are outside scope.

Differences within the technical texts affect two calculations. In VAR, use draws strictly between discrete cutoffs because the equations and pseudocode differ on equality. For exponential times use the displayed inverse on PDF page 16. Solving the stated CDF confirms the leading minus sign omitted in some inline text. In OM, use the opening reorder equation on PDF page 286 and the inventory model on pages 274-275. The worked example substitutes a standard deviation for mean lead-time demand. Only the safety stock calculation uses that deviation.

Each source code in `facts.py` resolves below. K followed by two digits denotes a chapter PDF in WORK. PDF page numbers count from the first file page when identified as PDF pages.

## Current scope and source checks

- **CA**. California Board for Professional Engineers, Land Surveyors, and Geologists, 2026 and 2027 Exam Schedule, `https://bpelsg.ca.gov/applicants/exam_schedule_final_filing_dates.pdf`, fetched 2026-12-31. The FE/FS rows on PDF pages 1 and 5 show continuous computer-based testing in both years.
- **NE**. Nebraska Board of Engineers and Architects, Fundamentals of Engineering Exam, `https://ea.nebraska.gov/fundamentals-engineering-fe-exam`, fetched 2026-12-31. Confirms the administrator and year-round computer delivery.
- **TX**. Texas Board of Professional Engineers and Land Surveyors, Licensing Exams, `https://pels.texas.gov/lic_exams.htm`, fetched 2026-12-31. The FE section confirms a discipline-specific examination administered by NCEES.
- **SCOPE**. NCEES, FE Industrial and Systems CBT Exam Specifications, July 2020, hosted by Professional Engineers in California Government, `https://pecg.org/wp-content/uploads/FE_Exam_Specs.pdf`, fetched 2026-12-31. PDF pages 16-18, printed pages 1-3 of the Industrial and Systems section, give 13 ranges, format, units and electronic reference. The appointment overview is on PDF page 1.
- **NSPE**. National Society of Professional Engineers, Code of Ethics for Engineers, `https://www.nspe.org/career-growth/ethics/nspe-code-ethics-engineers`, fetched 2026-12-31. The current directory identifies July 2019 as the revision.
- **ETHH**. NSPE, History of the Code of Ethics for Engineers, `https://www.nspe.org/career-growth/ethics/code-ethics/history-the-code-ethics-engineers`, fetched 2026-12-31. Dated amendments through July 2019.
- **ETH**. NSPE, Code of Ethics for Engineers, publication 1102, revised July 2019, `https://www.nspe.org/sites/default/files/resources/pdfs/Ethics/CodeofEthics/NSPECodeofEthicsforEngineers.pdf`, fetched 2026-12-31. Rules of Practice and Professional Obligations for professional decisions.
- **HFFD**. Federal Aviation Administration, Human Factors Design Standard register, `https://hf.tc.faa.gov/hfds/`, fetched 2026-12-31. Lists HF-STD-001B and identifies its scope.
- **HFSTD**. FAA, Human Factors Design Standard publication record, `https://hf.tc.faa.gov/publications/2016-12-human-factors-design-standard/`, fetched 2026-12-31. Confirms the December 2016 issue and links to the full text.
- **LIFE**. NIST Handbook 135e2025, Life Cycle Costing Manual for the Federal Energy Management Program, `https://nvlpubs.nist.gov/nistpubs/hb/2025/NIST.HB.135e2025.pdf`, fetched 2026-12-31. August 2025 edition, chapters 3-6 and 17 on cost comparison and cash flow mathematics.
- **LCC**. NIST HB 135e2022-upd1, withdrawal notice only, `https://nvlpubs.nist.gov/nistpubs/hb/2022/NIST.HB.135e2022-upd1.pdf`, fetched 2026-12-31. Cover identifies the 2025 replacement and August 12, 2025 transition. No superseded rule is used.

## Mathematics and science

- **CALC**. David Guichard, Single Variable Calculus, Early Transcendentals, Whitman College, `https://www.whitman.edu/mathematics/calculus/calculus.pdf`, fetched 2026-12-31. Chapters 6, 8, 9 and 11 on derivatives, integration, geometry and series.
- **ROW**. Georgia Tech, Interactive Linear Algebra 1.2, `https://textbooks.math.gatech.edu/ila/row-reduction.html`, fetched 2026-12-31. Row reduction, augmented pivots and inconsistency.
- **MUL**. Georgia Tech, Interactive Linear Algebra 3.4, `https://textbooks.math.gatech.edu/ila/matrix-multiplication.html`, fetched 2026-12-31. The row-column multiplication rule.
- **DET**. Georgia Tech, Interactive Linear Algebra 4.1, `https://textbooks.math.gatech.edu/ila/determinants-definitions-properties.html`, fetched 2026-12-31. Determinants of triangular matrices.
- **DOT**. Georgia Tech, Interactive Linear Algebra 6.1, `https://textbooks.math.gatech.edu/ila/dot-product.html`, fetched 2026-12-31. Vector lengths and unit directions.
- **FLUID**. OpenStax College Physics via BCcampus, 12.1, `https://pressbooks.bccampus.ca/collegephysics/chapter/flow-rate-and-its-relation-to-velocity/`, fetched 2026-12-31. Continuity and flow rate.
- **TEMP**. OpenStax College Physics via BCcampus, 14.2, `https://pressbooks.bccampus.ca/collegephysics/chapter/temperature-change-and-heat-capacity/`, fetched 2026-12-31. Sensible heat and specific heat capacity.
- **TORQUE**. OpenStax College Physics via BCcampus, 9.2, `https://pressbooks.bccampus.ca/collegephysics/chapter/the-second-condition-for-equilibrium/`, fetched 2026-12-31. Moment arms, torque and rotational equilibrium.
- **ENERGY**. OpenStax College Physics via BCcampus, 7.2, `https://pressbooks.bccampus.ca/collegephysics/chapter/kinetic-energy-and-the-work-energy-theorem/`, fetched 2026-12-31. Kinetic energy and net work.
- **ELAST**. OpenStax College Physics via BCcampus, 5.3, `https://pressbooks.bccampus.ca/collegephysics/chapter/elasticity-stress-and-strain/`, fetched 2026-12-31. Elastic elongation and Young's modulus.
- **OHM**. OpenStax College Physics via BCcampus, 21.1, `https://pressbooks.bccampus.ca/collegephysics/chapter/resistors-in-series-and-parallel/`, fetched 2026-12-31. Series and parallel resistor reductions.
- **POWER**. OpenStax College Physics via BCcampus, 20.4, `https://pressbooks.bccampus.ca/collegephysics/chapter/electric-power-and-energy/`, fetched 2026-12-31. Power in resistors and energy transfer.
- **CAPAC**. OpenStax College Physics via BCcampus, 19.6, `https://pressbooks.bccampus.ca/collegephysics/chapter/capacitors-in-series-and-parallel/`, fetched 2026-12-31. Charge and voltage in a series connection.

## Economics and management

- **ECO**. California State University, Northridge, ME 483 Engineering Economics, `https://www.csun.edu/~lcaretto/me483/04-engrEcon.pdf`, fetched 2026-12-31. Periodic compounding and effective interest.
- **AMS**. NIST Advanced Manufacturing Series 200-5, Investment Analysis Methods, `https://nvlpubs.nist.gov/nistpubs/ams/NIST.AMS.200-5.pdf`, fetched 2026-12-31. Net present value, IRR and discounted payback.
- **DEP**. California State University, Northridge, FIN 303, chapter 9, `https://www.csun.edu/~dm59084/FIN303/Ch9.pdf`, fetched 2026-12-31. Incremental cash flows, straight-line depreciation and the arithmetic of hypothetical tax effects.
- **GAO**. US Government Accountability Office, Schedule Assessment Guide, GAO-16-89G, `https://www.gao.gov/assets/gao-16-89g.pdf`, fetched 2026-12-31. Network calculations, critical paths, leveling, float and recovery.
- **COST**. US Government Accountability Office, Cost Estimating and Assessment Guide, GAO-20-195G, `https://www.gao.gov/assets/gao-20-195g.pdf`, fetched 2026-12-31. Work breakdown, performance measures, estimates at completion and both learning curve formulations.
- **DA**. Florida Gulf Coast University, Module One Notes, Decision Analysis, `https://ruby.fgcu.edu/courses/tharring/10183/m1_notes.htm`, fetched 2026-12-31. Maximin, minimax regret, information value and decision trees.

## Statistics and modeling

- **PROB4**. Hossein Pishro-Nik, Introduction to Probability, Statistics, and Random Processes 2.1.3, `https://www.probabilitycourse.com/chapter2/2_1_3_unordered_without_replacement.php`, fetched 2026-12-31. Combinations without replacement.
- **PROB1**. Pishro-Nik 1.4.3, `https://www.probabilitycourse.com/chapter1/1_4_3_bayes_rule.php`, fetched 2026-12-31. Bayes' rule and conditioning on a partition.
- **PET**. Pishro-Nik 3.2.2, `https://www.probabilitycourse.com/chapter3/3_2_2_expectation.php`, fetched 2026-12-31. Discrete expectation.
- **PVAR**. Pishro-Nik 3.2.4, `https://www.probabilitycourse.com/chapter3/3_2_4_variance.php`, fetched 2026-12-31. Variance from the first two raw moments.
- **NBIN**. NIST/SEMATECH e-Handbook 1.3.6.6.18, `https://www.itl.nist.gov/div898/handbook/eda/section3/eda366i.htm`, fetched 2026-12-31. Binomial mass function.
- **NPOI**. NIST/SEMATECH e-Handbook 1.3.6.6.19, `https://www.itl.nist.gov/div898/handbook/eda/section3/eda366j.htm`, fetched 2026-12-31. Poisson probabilities over a fixed interval.
- **NUNI**. NIST/SEMATECH e-Handbook 1.3.6.6.2, `https://www.itl.nist.gov/div898/handbook/eda/section3/eda3662.htm`, fetched 2026-12-31. Uniform density and cumulative probability.
- **NREG**. NIST/SEMATECH e-Handbook 1.3.6.6.1, `https://www.itl.nist.gov/div898/handbook/eda/section3/eda3661.htm`, fetched 2026-12-31. Sampling distribution of a mean.
- **CONF**. NIST/SEMATECH e-Handbook 1.3.5.2, `https://www.itl.nist.gov/div898/handbook/eda/section3/eda352.htm`, fetched 2026-12-31. Confidence limits for a mean.
- **PRCC**. NIST/SEMATECH e-Handbook 7.2.2.2, `https://www.itl.nist.gov/div898/handbook/prc/section2/prc222.htm`, fetched 2026-12-31. Precision and sample sizes.
- **PRC22**. NIST/SEMATECH e-Handbook 7.2.2, `https://www.itl.nist.gov/div898/handbook/prc/section2/prc22.htm`, fetched 2026-12-31. Testing a population mean.
- **NEST**. NIST/SEMATECH e-Handbook 1.3.5.8, `https://www.itl.nist.gov/div898/handbook/eda/section3/eda358.htm`, fetched 2026-12-31. Chi-square test for variance.
- **PRC13**. NIST/SEMATECH e-Handbook 7.1.3, `https://www.itl.nist.gov/div898/handbook/prc/section1/prc13.htm`, fetched 2026-12-31. Test direction and error types.
- **PMD431**. NIST/SEMATECH e-Handbook 4.4.3.1, `https://www.itl.nist.gov/div898/handbook/pmd/section4/pmd431.htm`, fetched 2026-12-31. Least-squares criterion and parameter estimates.
- **REGS**. NIST/SEMATECH e-Handbook 4.4.4.2, `https://www.itl.nist.gov/div898/handbook/pmd/section4/pmd442.htm`, fetched 2026-12-31. Detecting nonconstant variation.
- **PRI333**. NIST/SEMATECH e-Handbook 5.3.3.3, `https://www.itl.nist.gov/div898/handbook/pri/section3/pri333.htm`, fetched 2026-12-31. Full factorial designs.
- **PRI332**. NIST/SEMATECH e-Handbook 5.3.3.2, `https://www.itl.nist.gov/div898/handbook/pri/section3/pri332.htm`, fetched 2026-12-31. Blocking and nuisance factors.
- **ANOVA**. NIST/SEMATECH e-Handbook 7.4.3.3, `https://www.itl.nist.gov/div898/handbook/prc/section4/prc433.htm`, fetched 2026-12-31. One-way analysis of variance.
- **JOIN**. PostgreSQL documentation, 2.6 Joins Between Tables, `https://www.postgresql.org/docs/current/tutorial-join.html`, fetched 2026-12-31. Relational left outer joins and nulls.
- **CSV**. PostgreSQL documentation, 2.7 Aggregate Functions, `https://www.postgresql.org/docs/current/tutorial-agg.html`, fetched 2026-12-31. Input rows and grouped results.
- **PY1**. Python Tutorial, 4 More Control Flow Tools, `https://docs.python.org/3/tutorial/controlflow.html`, fetched 2026-12-31. Iteration, end points and continue.
- **PY2**. Python Tutorial, 5 Data Structures, `https://docs.python.org/3/tutorial/datastructures.html`, fetched 2026-12-31. Last-in, first-out stack operations.
- **FLP**. Richland Community College, 5.6 Linear Programming, `https://people.richland.edu/james/lecture/m116/systems/linear.html`, fetched 2026-12-31. Constraint formulation, feasible regions and vertex solutions.
- **MIP**. Google OR-Tools, Solving a MIP Problem, `https://developers.google.com/optimization/mip/mip_example`, fetched 2026-12-31. Comparing continuous and integer optima.
- **ASS**. Google OR-Tools, The Assignment Problem, `https://developers.google.com/optimization/assignment/assignment_example`, fetched 2026-12-31. Binary assignment constraints and objective.
- **DUL**. Fernando Ordonez, ISE 536 Lecture 11, Duality, hosted by Duke University, `https://people.duke.edu/~psun/bio/for_chenxin/lectures/lect12.pdf`, fetched 2026-12-31. Interpretation of shadow prices and slack.
- **QUE**. Richard Newman, University of Florida, Elementary Queuing Theory Notes, `https://www.cise.ufl.edu/~nemo/cop5615/queuing.html`, fetched 2026-12-31. Little's result and M/M/1 and M/M/c steady-state formulas.
- **MCH**. Karl Sigman, Columbia University, Discrete-time Markov chains, `https://www.columbia.edu/~ks20/stochastic-I/stochastic-I-MCI.pdf`, fetched 2026-12-31. Transition matrices and Chapman-Kolmogorov equations.
- **VAR**. Davar Khoshnevisan, University of Utah, Stochastic Processes and Simulation, `https://www.math.utah.edu/~davar/math5040/2008/Notes/Lectures.pdf`, fetched 2026-12-31. Modules 1 and 3 on discrete sampling and inverse transforms.

## Production, facilities and work

- **OM**. Abbas and Goosheh, Fundamentals of Operations Management, Fanshawe College, 2024, `https://ecampusontario.pressbooks.pub/fundamentalsopsmgmt/open/download?type=pdf`, fetched 2026-12-31. Chapters 3-8 on forecasting, capacity, locations, quality, supply networks and inventory. Figure formulas included.
- **KSU**. Kennesaw State University, Work Measurement and Ergonomics Open Textbook, 2025, `https://alg.manifoldapp.org/projects/work-measurement-ergo-ksu`, fetched 2026-12-31. Publisher's listing for the chapters identified by K and two digits below.
- **WORK**. Keyser, Pooyan, Li and Awad, Work Measurement and Ergonomics, chapter PDFs from OpenALG, `https://cdn.alg.manifoldapp.org/store/actioncallout/f/3/f/f3fcca18-0889-4449-9b1c-dd81714fd1ea/attachment/e633e43e23a3555649b707600a77c079.zip`, fetched 2026-12-31. K01 covers process symbols, K02 flow diagrams, K04 workflow and lots, K05 line balance and transfer, K06 motion economy, K07 allowances, K09 direct time study, K11 predetermined times and K13 work sampling.
- **BED**. NIST, Powder Bed Fusion, `https://www.nist.gov/additive-manufacturing/research-areas/technologies/powder-bed-fusion`, fetched 2026-12-31. Selective fusion in a layer of powder.
- **DED**. NIST, Directed Energy Deposition, `https://www.nist.gov/additive-manufacturing/research-areas/technologies/directed-energy-deposition`, fetched 2026-12-31. Feedstock deposited and fused at the target.
- **CELL**. US Environmental Protection Agency, Lean Thinking and Methods, Cellular Manufacturing, `https://www.epa.gov/sustainability/lean-thinking-and-methods-cellular-manufacturing`, fetched 2026-12-31. Layout, changeovers and autonomation.
- **PULL**. US EPA, Lean Thinking and Methods, JIT and Kanban, `https://www.epa.gov/sustainability/lean-thinking-and-methods-jitkanban`, fetched 2026-12-31. Pull quantities and production sequence.
- **PMC431**. NIST/SEMATECH e-Handbook 6.4.3.1, `https://www.itl.nist.gov/div898/handbook/pmc/section4/pmc431.htm`, fetched 2026-12-31. Exponential smoothing forecast.
- **SSD**. Oracle MRP User's Guide, Material Requirements Planning, `https://docs.oracle.com/cd/E26401_01/doc.122/e48795/T478564T478850.htm`, fetched 2026-12-31. Lot-for-lot netting, gross-to-net explosion and time phasing.
- **D2**. SciPy reference, cityblock, `https://docs.scipy.org/doc/scipy/reference/generated/scipy.spatial.distance.cityblock.html`, fetched 2026-12-31. Sum of absolute differences for orthogonal distances.
- **D3**. SciPy reference, euclidean, `https://docs.scipy.org/doc/scipy/reference/generated/scipy.spatial.distance.euclidean.html`, fetched 2026-12-31. Euclidean distance formula with unit weights.
- **NET**. Google OR-Tools, Minimum Cost Flows, `https://developers.google.com/optimization/flow/mincostflow`, fetched 2026-12-31. Arc costs and supply-demand balances.
- **MAX**. Google OR-Tools, Maximum Flows, `https://developers.google.com/optimization/flow/maxflow`, fetched 2026-12-31. Arc capacities and conservation.
- **NCV**. NIST/SEMATECH e-Handbook 2.5.5, `https://www.itl.nist.gov/div898/handbook/mpc/section5/mpc55.htm`, fetched 2026-12-31. Variance propagation for an independent sum.

## Human factors and safety

- **FAAH**. FAA, Human Factors Design Standard HF-STD-001B, December 2016, `https://hf.tc.faa.gov/publications/2016-12-human-factors-design-standard/full_text.pdf`, fetched 2026-12-31. Display geometry, controls, graphic coding and anthropometry.
- **HY**. North Carolina Department of Labor, Industrial Hygiene Compliance, chapter XV, `https://www.labor.nc.gov/osh/osh-enforcement-procedures/fom-chapter-15-industrial-hygiene-compliance/open`, fetched 2026-12-31. PDF page 9, time-weighted exposure and additive mixture calculations only.
- **EQ**. Canadian Centre for Occupational Health and Safety, Noise - Basic Information, `https://www.ccohs.ca/oshanswers/phys_agents/noise/noise_basic.html`, fetched 2026-12-31. Acoustic level calculations using Tables 3-4 and Appendix A.
- **HIER**. University of Texas at Austin, Hierarchy of Controls, `https://ehs.utexas.edu/working-safely/safety-programs/hierarchy-of-controls`, fetched 2026-12-31. Physical isolation and work rotation as distinct types of control.
- **CO**. Canadian Centre for Occupational Health and Safety, Working in a Standing Position, `https://www.ccohs.ca/oshanswers/ergonomics/standing/standing_basic.html`, fetched 2026-12-31. Relative work surface heights for precision and force tasks.

## Quality and systems

- **PMC16**. NIST/SEMATECH e-Handbook 6.1.6, `https://www.itl.nist.gov/div898/handbook/pmc/section1/pmc16.htm`, fetched 2026-12-31. Capability, centering and deviation from target.
- **PMC321**. NIST/SEMATECH e-Handbook 6.3.2.1, `https://www.itl.nist.gov/div898/handbook/pmc/section3/pmc321.htm`, fetched 2026-12-31. Subgroup mean and range limits.
- **PMC322**. NIST/SEMATECH e-Handbook 6.3.2.2, `https://www.itl.nist.gov/div898/handbook/pmc/section3/pmc322.htm`, fetched 2026-12-31. Moving ranges for individual observations.
- **PMC332**. NIST/SEMATECH e-Handbook 6.3.3.2, `https://www.itl.nist.gov/div898/handbook/pmc/section3/pmc332.htm`, fetched 2026-12-31. Fraction nonconforming charts.
- **PMC331**. NIST/SEMATECH e-Handbook 6.3.3.1, `https://www.itl.nist.gov/div898/handbook/pmc/section3/pmc331.htm`, fetched 2026-12-31. Poisson count limits.
- **PMC323**. NIST/SEMATECH e-Handbook 6.3.2.3, `https://www.itl.nist.gov/div898/handbook/pmc/section3/pmc323.htm`, fetched 2026-12-31. Cumulative sums of signed shifts.
- **PMC22**. NIST/SEMATECH e-Handbook 6.2.2, `https://www.itl.nist.gov/div898/handbook/pmc/section2/pmc22.htm`, fetched 2026-12-31. Acceptance risks, outgoing quality and total inspection.
- **PMC24**. NIST/SEMATECH e-Handbook 6.2.4, `https://www.itl.nist.gov/div898/handbook/pmc/section2/pmc24.htm`, fetched 2026-12-31. Double sampling and combining defectives.
- **KREQ**. NASA Systems Engineering Handbook, 4.2 Technical Requirements Definition, `https://www.nasa.gov/reference/4-2-technical-requirements-definition/`, fetched 2026-12-31. Functional and performance criteria.
- **SYS5**. NASA Systems Engineering Handbook, 6.2 Requirements Management, `https://www.nasa.gov/reference/6-2-requirements-management/`, fetched 2026-12-31. Parent and child traceability.
- **SYS1**. NASA Systems Engineering Handbook, 4.3 Logical Decomposition, `https://www.nasa.gov/reference/4-3-logical-decomposition/`, fetched 2026-12-31. Functional analysis and allocation.
- **SYS4**. NASA Systems Engineering Handbook, 6.3 Interface Management, `https://www.nasa.gov/reference/6-3-interface-management/`, fetched 2026-12-31. Controlled interface documentation.
- **SYS2**. NASA Systems Engineering Handbook, 5.3 Product Verification, `https://www.nasa.gov/reference/5-3-product-verification/`, fetched 2026-12-31. Conformance to requirements.
- **SYS3**. NASA Systems Engineering Handbook, 5.4 Product Validation, `https://www.nasa.gov/reference/5-4-product-validation/`, fetched 2026-12-31. Intended use under operating conditions.
- **SYS6**. NASA Systems Engineering Handbook, 3.0 Program and Project Life Cycle, `https://www.nasa.gov/reference/3-0-nasa-program-project-life-cycle/`, fetched 2026-12-31. Concept feasibility through end of life.
- **KCFG**. NASA Systems Engineering Handbook, 6.5 Configuration Management, `https://www.nasa.gov/reference/6-5-configuration-management/`, fetched 2026-12-31. Status accounting and configuration audits.
- **REL1**. NASA Systems Engineering Handbook, 6.4 Technical Risk Management, `https://www.nasa.gov/reference/6-4-technical-risk-management/`, fetched 2026-12-31. Risk scenarios, likelihood, consequences and triggers.
- **APR161**. NIST/SEMATECH e-Handbook 8.1.6.1, `https://www.itl.nist.gov/div898/handbook/apr/section1/apr161.htm`, fetched 2026-12-31. Exponential lifetime, mean and median.
- **APR182**. NIST/SEMATECH e-Handbook 8.1.8.2, `https://www.itl.nist.gov/div898/handbook/apr/section1/apr182.htm`, fetched 2026-12-31. Independent series components.
- **APR183**. NIST/SEMATECH e-Handbook 8.1.8.3, `https://www.itl.nist.gov/div898/handbook/apr/section1/apr183.htm`, fetched 2026-12-31. Independent parallel components.
- **APR123**. NIST/SEMATECH e-Handbook 8.1.2.3, `https://www.itl.nist.gov/div898/handbook/apr/section1/apr123.htm`, fetched 2026-12-31. Hazard as density divided by survival.
- **AV**. Amazon Web Services, Understanding Availability, equation 2, `https://docs.aws.amazon.com/whitepapers/latest/availability-and-beyond-improving-resilience/understanding-availability.html`, fetched 2026-12-31. Repair-cycle availability from mean up and down times.

```source-review
[
  {
    "kind": "exam",
    "topic": "US FE Industrial and Systems, English, scope and format",
    "authority": "https://pecg.org/wp-content/uploads/FE_Exam_Specs.pdf",
    "crossCheck": "https://bpelsg.ca.gov/applicants/exam_schedule_final_filing_dates.pdf",
    "edition": "FE Industrial and Systems CBT Exam Specifications, July 2020",
    "checked": "2026-12-31",
    "effective": null,
    "outcome": "confirmed",
    "finding": "The Industrial and Systems section of the public copy explicitly applies beginning with July 2020. It lists 13 content areas, 110 questions, SI and US customary units, an electronic reference and a six-hour appointment. California lists continuous CBT in both 2026 and 2027. Nebraska confirms year-round CBT and Texas confirms discipline-specific delivery. The board calendars establish delivery only. The specification states a month rather than a precise start day."
  },
  {
    "kind": "guidance",
    "topic": "Professional engineering conduct in the named code",
    "authority": "https://www.nspe.org/sites/default/files/resources/pdfs/Ethics/CodeofEthics/NSPECodeofEthicsforEngineers.pdf",
    "crossCheck": "https://www.nspe.org/career-growth/ethics/code-ethics/history-the-code-ethics-engineers",
    "edition": "NSPE Code of Ethics for Engineers, publication 1102, revised July 2019",
    "checked": "2026-12-31",
    "effective": null,
    "outcome": "confirmed",
    "finding": "The PDF and the current NSPE listing identify July 2019. The issuer history ends with that revision and gives no separate commencement date. Only the named code applies to these cases."
  },
  {
    "kind": "standard",
    "topic": "Human factors conventions for displays, controls and body dimensions",
    "authority": "https://hf.tc.faa.gov/publications/2016-12-human-factors-design-standard/full_text.pdf",
    "crossCheck": "https://hf.tc.faa.gov/hfds/",
    "edition": "FAA HF-STD-001B, December 2016",
    "checked": "2026-12-31",
    "effective": null,
    "outcome": "confirmed",
    "finding": "The current standard register and publication record identify issue B and the PDF is dated December 30, 2016. No separate effective date is stated. Use named criteria for FAA-specific cases and otherwise use engineering relationships."
  },
  {
    "kind": "guidance",
    "topic": "Time value and life-cycle cost mathematics",
    "authority": "https://nvlpubs.nist.gov/nistpubs/hb/2025/NIST.HB.135e2025.pdf",
    "crossCheck": "https://nvlpubs.nist.gov/nistpubs/hb/2022/NIST.HB.135e2022-upd1.pdf",
    "edition": "NIST Handbook 135e2025, August 2025",
    "checked": "2026-12-31",
    "effective": "2025-08-12",
    "outcome": "confirmed",
    "finding": "The 2022 update carries a withdrawal notice identifying this replacement and date. Checked the formulas in the August 2025 issue. No federal discount values or program eligibility rules enter the bank."
  }
]
```
