# FTCE General Knowledge fact sheet. Scope from the redeveloped GK Competencies and Skills
# (fl.nesinc.com FL_SG_obj_GK_redev.htm, fetched 2026-12-06). Grammar, usage and argument rules
# from the Purdue OWL pages in sources.md (fetched 2026-12-06). Math facts are standard
# properties and formulas inside the 18 math skills; worked numbers checked by hand.
# Word-usage pairs re-read on Towson OWS on 2026-12-12. Transition words from Purdue OWL
# Transitional Devices, fetched 2026-12-12.
# Fact gate 2026-12-12: 23 facts cut; F183 to F194 added from Purdue OWL Using Logic and
# Paragraphs and Paragraphing and OpenStax Contemporary Mathematics 10.2 (all fetched 2026-12-12).
# F195 to F199 added 2026-12-12 from Purdue OWL Rhetorical Strategies, the SHSU Literary Elements
# handout and the Hunter College Glossary of Literary Terms (all fetched 2026-12-12).
#
# Notes for question writers (not facts): the GK Mathematics Reference Sheet (fetched 2026-12-12)
# gives the circle, triangle, rectangle, trapezoid and parallelogram areas, surface area and
# volume formulas, the Pythagorean theorem, I = prt, d = rt, slope, distance and midpoint
# formulas and the unit conversions listed in sources.md. Math items on those formulas test their
# use, never their recall. The sheet takes pi as 3.14 or 22/7, so compute keys with one of those
# and say which in the stem. Metric numbers on the sheet have no comma at four digits (9960) and a
# space at five or more (12 500).
FACTS = [
    # ---- LST: ELS Competency 1, language structure (pool 20, needs 12) ----
    ("F001", "LST", "rule", "An introductory participial phrase must describe the subject of the main clause; if it describes someone not named there, it is a dangling modifier.", "GK ELS C1 S1; OWL dangling modifiers"),
    ("F002", "LST", "rule", "A dangling modifier is fixed by making the doer of the opening phrase the subject of the main clause, or by turning the phrase into a clause with its own subject.", "GK ELS C1 S1; OWL dangling modifiers"),
    ("F003", "LST", "rule", "A limiting word such as only, just or almost goes directly before the word it limits; moving it changes the meaning of the sentence.", "GK ELS C1 S1 modifier placement"),
    ("F004", "LST", "rule", "A modifying phrase is placed next to the word it describes, so a phrase such as with a broken leg next to the wrong noun is a misplaced modifier.", "GK ELS C1 S1 modifier placement"),
    ("F005", "LST", "rule", "Items joined by and or or in a series take the same grammatical form, such as all -ing words or all verb phrases.", "GK ELS C1 S2; OWL parallel structure"),
    ("F006", "LST", "rule", "In a series of infinitives, to goes before every verb or only before the first one, never before some and not others.", "GK ELS C1 S2; OWL parallel structure"),
    ("F007", "LST", "rule", "Switching from active to passive voice partway through a series of clauses breaks parallel structure.", "GK ELS C1 S2; OWL parallel structure"),
    ("F008", "LST", "rule", "Paired conjunctions such as not only ... but also and either ... or are followed by the same kind of word or phrase on both sides.", "GK ELS C1 S2 parallel expressions"),
    ("F009", "LST", "rule", "A word such as because, although or when at the start of a clause makes it dependent, so the clause cannot stand alone as a sentence.", "GK ELS C1 S3 sentence structure"),
    ("F010", "LST", "condition", "Two related short sentences can be combined by making the less important idea a dependent clause, such as one beginning with although or because.", "GK ELS C1 S3 sentence structure"),
    ("F011", "LST", "condition", "An appositive phrase can combine two sentences that both name the same person, as in Ms. Diaz, the new principal, spoke first.", "GK ELS C1 S3 sentence structure"),
    ("F014", "LST", "sign", "Words such as whereas, on the other hand, conversely and in contrast signal a comparison-and-contrast pattern of organization.", "GK ELS C1 S4; OWL transitional devices"),
    ("F181", "LST", "sign", "Nevertheless, despite and in spite of signal an exception to the point before, while moreover, furthermore and in addition add a point in the same direction.", "GK ELS C1 S4; OWL transitional devices"),
    ("F182", "LST", "rule", "A dependent clause that begins with a marker such as when or because can move to the start of a sentence, followed by a comma, without changing the meaning.", "GK ELS C1 S3; OWL similar sentence patterns"),

    # ---- VOC: ELS Competency 2, vocabulary application (pool 20, needs 12) ----
    ("F017", "VOC", "rule", "Affect is usually the verb meaning to influence, and effect is usually the noun meaning a result.", "GK ELS C2 S2; Towson OWS affect/effect"),
    ("F018", "VOC", "rule", "Its is the possessive form and it's means it is or it has.", "GK ELS C2 S2; Towson OWS its/it's"),
    ("F019", "VOC", "rule", "Fewer is used with things that can be counted, and less as an adjective is used only with amounts that cannot be counted.", "GK ELS C2 S2; Towson OWS fewer/less"),
    ("F021", "VOC", "rule", "Accept is a verb meaning to receive or to regard as true, and except is a preposition meaning but, marking an exception.", "GK ELS C2 S2; Towson OWS accept/except"),
    ("F022", "VOC", "rule", "Principal is the head of a school or, as an adjective, first or leading in importance, and principle is a rule of conduct or a fundamental truth.", "GK ELS C2 S2; Towson OWS principal/principle"),
    ("F023", "VOC", "rule", "Complement means to complete or go well with, and compliment means to praise or the praise offered.", "GK ELS C2 S2; Towson OWS complement/compliment"),
    ("F024", "VOC", "rule", "Lie means to recline and takes no object; lay means to put something down and takes an object.", "GK ELS C2 S2; Towson OWS lie/lay"),
    ("F180", "VOC", "rule", "The past tense of lie (recline) is lay and its past participle is lain, while lay (put) becomes laid in both forms.", "GK ELS C2 S2; Towson OWS lie/lay"),
    ("F025", "VOC", "role", "A speaker or writer implies a meaning, and the listener or reader infers it.", "GK ELS C2 S2; Towson OWS imply/infer"),
    ("F026", "VOC", "rule", "Farther refers to physical distance, and further refers to additional or greater detail in thought or discussion, never to physical space.", "GK ELS C2 S2; Towson OWS farther/further"),
    ("F163", "VOC", "rule", "Disinterested means impartial or unbiased, and uninterested means having no interest in something.", "Towson OWS disinterested/uninterested"),
    ("F164", "VOC", "rule", "An allusion is an indirect reference, an illusion is a false perception of reality, and a delusion is a false belief held in spite of evidence against it.", "Towson OWS allusion/illusion/delusion"),

    # ---- CNV: ELS Competency 3, standard English conventions (pool 20, needs 12) ----
    ("F035", "CNV", "rule", "When subjects are joined by or or nor, the verb agrees with the subject nearer to it.", "GK ELS C3 S3; OWL subject-verb agreement"),
    ("F036", "CNV", "rule", "A phrase between the subject and verb, such as of the students, does not change which verb form the subject takes.", "GK ELS C3 S3; OWL subject-verb agreement"),
    ("F037", "CNV", "rule", "Indefinite pronouns such as each, either, neither, everyone and no one take singular verbs.", "GK ELS C3 S3; OWL subject-verb agreement"),
    ("F038", "CNV", "rule", "In a sentence beginning with there is or there are, the verb agrees with the noun that follows it.", "GK ELS C3 S3; OWL subject-verb agreement"),
    ("F039", "CNV", "rule", "Phrases such as together with, as well as and along with do not make a singular subject plural.", "GK ELS C3 S3; OWL subject-verb agreement"),
    ("F040", "CNV", "rule", "Nouns such as news, mathematics and civics are plural in form but take singular verbs.", "GK ELS C3 S3; OWL subject-verb agreement"),
    ("F041", "CNV", "rule", "A collective noun such as team, committee or class takes a singular verb when it refers to the group acting as one unit.", "GK ELS C3 S3; OWL subject-verb agreement"),
    ("F042", "CNV", "rule", "To choose the case in a compound such as Maria and me, drop the other person and test the pronoun alone.", "GK ELS C3 S7; OWL pronoun case"),
    ("F043", "CNV", "rule", "After than or as in a comparison, choose the pronoun that would fit if the sentence were finished, as in taller than I am.", "GK ELS C3 S7; OWL pronoun case"),
    ("F044", "CNV", "rule", "Who is used as a subject and whom as an object of a verb or preposition.", "GK ELS C3 S7; OWL pronoun case"),
    ("F045", "CNV", "rule", "A pronoun that is the object of a preposition takes the objective case, so between you and me is correct.", "GK ELS C3 S7; OWL pronoun case"),
    ("F047", "CNV", "rule", "A sentence that starts in one person, such as one, should not shift to another, such as you, for the same people.", "GK ELS C3 S5 pronoun shifts"),
    ("F048", "CNV", "rule", "A pronoun such as they or it must point to one clear noun; if two nouns could fit, the reference is unclear.", "GK ELS C3 S6 pronoun reference"),
    ("F049", "CNV", "rule", "A passage telling events in the past keeps the past tense unless the time of the action changes.", "GK ELS C3 S2 tense shifts"),
    ("F050", "CNV", "rule", "Irregular verbs use their past participle after have, as in have gone, have written and have chosen.", "GK ELS C3 S1 verb forms"),
    ("F051", "CNV", "rule", "After a linking verb such as feel, seem or look, an adjective describes the subject, so I feel bad is correct.", "GK ELS C3 S8 adjectives and adverbs"),
    ("F052", "CNV", "rule", "An adverb, not an adjective, modifies an action verb, so she did well on the test is correct.", "GK ELS C3 S8 adjectives and adverbs"),
    ("F053", "CNV", "rule", "The comparative form (better, taller) compares two things and the superlative (best, tallest) compares three or more.", "GK ELS C3 S9 comparatives and superlatives"),
    ("F055", "CNV", "rule", "Two independent clauses joined by and, but, or, nor, for, so or yet take a comma before the conjunction.", "GK ELS C3 S11; OWL run-ons"),
    ("F056", "CNV", "rule", "Two independent clauses joined only by a comma form a comma splice, fixed with a semicolon, a period, or a comma plus a coordinating conjunction.", "GK ELS C3 S11; OWL run-ons"),
    ("F057", "CNV", "rule", "A conjunctive adverb such as however joining two independent clauses takes a semicolon before it and a comma after it.", "GK ELS C3 S11; OWL run-ons"),
    ("F059", "CNV", "rule", "A plural noun ending in s shows possession with an apostrophe after the s, as in the students' lockers.", "GK ELS C3 S11 punctuation"),
    ("F060", "CNV", "rule", "Seasons and compass directions are not capitalized, but a direction used as the name of a region, as in the South, is.", "GK ELS C3 S12 capitalization"),
    ("F061", "CNV", "rule", "A title such as principal is capitalized directly before a name but not when it follows the name or stands alone.", "GK ELS C3 S12 capitalization"),

    # ---- RKI: Reading Competency 1, key ideas and details (pool 20, needs 12) ----
    ("F062", "RKI", "rule", "The central idea of a passage is the point most of its sentences support, not a detail mentioned in only one place.", "GK Reading C1 S4 central ideas"),
    ("F063", "RKI", "rule", "A good summary states the central idea and key supporting points in neutral words and leaves out minor details and the reader's opinions.", "GK Reading C1 S5 summarizing"),
    ("F074", "RKI", "condition", "A statement that can be checked against records or measurements is a fact; a statement of judgment, often with words like best or should, is an opinion.", "GK Reading C1 S3 evidence-based reasoning"),
    ("F077", "RKI", "condition", "A sequence of events in a passage is read from the time signals in the text, which may differ from the order in which events are told.", "GK Reading C1 S6 relationships"),
    ("F165", "RKI", "role", "In an argument the claim is the assertion the author wants to prove, and the grounds are the evidence and facts offered to support it.", "GK Reading C1 S3; OWL Toulmin argument"),
    ("F166", "RKI", "rule", "The warrant is the assumption that links the grounds to the claim; it is often left unstated, so finding it means naming what must be true for the evidence to support the claim.", "GK Reading C1 S3; OWL Toulmin argument"),
    ("F169", "RKI", "rule", "A paraphrase restates a passage in new words and keeps its detail, while a summary drops the smaller details and keeps only the primary points.", "GK Reading C1 S5; OWL paraphrasing and summary"),
    ("F170", "RKI", "rule", "A theme is an abstract idea that emerges from how a work treats its subject, so it is a general insight the events suggest, not the subject itself or a plot event.", "GK Reading C1 S4; OWL literary terms"),
    ("F183", "RKI", "rule", "A topic sentence states in general terms what a paragraph is about; it is often near the beginning but can occur anywhere, so the first sentence is not automatically the main idea.", "GK Reading C1 S4; OWL paragraphs and paragraphing"),
    ("F195", "RKI", "sign", "An appeal to ethos rests on the writer's character, credibility or reliability; citing credible sources properly and stating the opposing position accurately build it.", "GK Reading C1 S3; OWL rhetorical strategies"),
    ("F196", "RKI", "sign", "An appeal to pathos works on the audience's needs, values and emotions, as when a writer tells one abused child's story instead of giving the yearly totals.", "GK Reading C1 S3; OWL rhetorical strategies"),
    ("F197", "RKI", "sign", "An appeal to logos relies on logic or reason, such as inductive or deductive reasoning from a sufficient amount of reliable evidence.", "GK Reading C1 S3; OWL rhetorical strategies"),

    # ---- RTS: Reading Competency 2, text structure and meaning (pool 16, needs 10) ----
    ("F078", "RTS", "rule", "A simile compares two unlike things using like or as; a metaphor makes the comparison without them.", "GK Reading C2 S1 figurative language"),
    ("F079", "RTS", "rule", "Personification gives human actions or feelings to something that is not human, as in the wind whispered.", "GK Reading C2 S1 figurative language"),
    ("F080", "RTS", "rule", "Hyperbole is deliberate exaggeration for effect, as in I have told you a million times.", "GK Reading C2 S1 figurative language"),
    ("F086", "RTS", "condition", "A first-person narrator uses I or we and can report only what that narrator knows; a third-person omniscient narrator can report any character's thoughts.", "GK Reading C2 S4 point of view"),
    ("F172", "RTS", "sequence", "In plot structure the exposition comes first and introduces characters, setting and background; the climax is the height of the conflict; the denouement, or falling action, follows as the central conflicts are resolved.", "GK Reading C2 S3; OWL literary terms"),
    ("F173", "RTS", "rule", "Irony is saying one thing and meaning the opposite, as when a speaker calls a downpour lovely weather.", "GK Reading C2 S1; OWL literary terms"),
    ("F175", "RTS", "rule", "Alliteration is the repetition of the same sound, usually the first consonant, in nearby words, as in silent silver snow.", "GK Reading C2 S1; OWL literary terms"),
    ("F187", "RTS", "role", "A sentence at the end of a paragraph that leads into the idea of the next paragraph is a transition; its role is to link the paragraphs, not to state the paragraph's main idea.", "GK Reading C2 S3; OWL paragraphs and paragraphing"),
    ("F198", "RTS", "condition", "Dramatic irony is a gap between what a character believes and what the reader or audience knows to be true.", "GK Reading C2 S1; SHSU literary elements"),

    # ---- RII: Reading Competency 3, integrating information and ideas (pool 24, needs 15) ----
    ("F092", "RII", "rule", "A hasty generalization reaches a broad conclusion from too little or unrepresentative evidence.", "GK Reading C3 S2; OWL fallacies"),
    ("F093", "RII", "rule", "The post hoc fallacy assumes that because one event came before another, the first caused the second.", "GK Reading C3 S2; OWL fallacies"),
    ("F094", "RII", "rule", "A circular argument restates its conclusion as its own evidence instead of proving it.", "GK Reading C3 S2; OWL fallacies"),
    ("F095", "RII", "rule", "An either/or argument presents only two options when other options exist.", "GK Reading C3 S2; OWL fallacies"),
    ("F096", "RII", "rule", "An ad hominem argument attacks the person making a claim instead of the claim itself.", "GK Reading C3 S2; OWL fallacies"),
    ("F097", "RII", "rule", "A slippery slope argument claims one step will lead through a chain of steps to an extreme result without showing that the chain will happen.", "GK Reading C3 S2; OWL fallacies"),
    ("F098", "RII", "rule", "A straw man argument restates an opponent's view in a weaker or more extreme form and then attacks that version.", "GK Reading C3 S2; OWL fallacies"),
    ("F099", "RII", "rule", "A bandwagon appeal argues that something is right because many people believe or do it.", "GK Reading C3 S2; OWL fallacies"),
    ("F100", "RII", "rule", "A red herring shifts attention to a side issue to avoid the question being argued.", "GK Reading C3 S2; OWL fallacies"),
    ("F102", "RII", "condition", "Two variables that rise together in data do not show that one causes the other.", "GK Reading C3 S2 validity of reasoning"),
    ("F106", "RII", "condition", "An expert's opinion supports a claim only when the claim is within that expert's field.", "GK Reading C3 S2 evaluating claims"),
    ("F176", "RII", "rule", "The genetic fallacy judges a person, idea or institution by where it came from instead of by its merits.", "GK Reading C3 S2; OWL fallacies"),
    ("F179", "RII", "role", "A counterclaim is an opposing view that negates the author's point, and the rebuttal answers it with the author's own evidence.", "GK Reading C3 S2; OWL organizing your argument"),
    ("F190", "RII", "rule", "In deductive reasoning true premises give conclusive proof of the conclusion; in inductive reasoning the premises give only some basis for it, so an inductive conclusion can be false even when its evidence is true.", "GK Reading C3 S2; OWL using logic"),
    ("F191", "RII", "condition", "A conclusion can follow logically from its premises and still not be established if a premise is false or not accepted, so an argument is evaluated on its premises as well as on the link to the conclusion.", "GK Reading C3 S2; OWL using logic"),

    # ---- NUM: Math Competency 1, number sense and operations (pool 20, needs 12) ----
    ("F107", "NUM", "sequence", "Order of operations: parentheses first, then exponents, then multiplication and division from left to right, then addition and subtraction from left to right.", "GK Math C1 S3 order of operations"),
    ("F109", "NUM", "rule", "On a number line, a negative number farther from zero is smaller, so -7 is less than -2.", "GK Math C1 S1 comparing real numbers"),
    ("F110", "NUM", "number", "The square root of 2 is about 1.41, so it lies between 1 and 2 on the number line, closer to 1.5 than to 1.", "GK Math C1 S1 locating real numbers"),
    ("F111", "NUM", "rule", "Percent change equals the change divided by the original amount, times 100.", "GK Math C1 S2 percentages"),
    ("F113", "NUM", "number", "Successive discounts multiply: 20% off followed by 10% off leaves 0.8 x 0.9 = 72% of the price, a 28% total discount.", "GK Math C1 S2 percentages"),
    ("F114", "NUM", "rule", "Simple interest equals principal times annual rate (as a decimal) times time in years.", "GK Math C1 S2 simple interest; on GK reference sheet: test use, not recall"),
    ("F116", "NUM", "rule", "Dividing by a fraction is the same as multiplying by its reciprocal, so 6 divided by 1/2 is 12.", "GK Math C1 S2 operations on rational numbers"),
    ("F117", "NUM", "rule", "The product or quotient of two negative numbers is positive; of one negative and one positive, negative.", "GK Math C1 S2 operations on rational numbers"),
    ("F118", "NUM", "rule", "To compare fractions, write them with a common denominator or as decimals; 5/8 = 0.625 is greater than 3/5 = 0.6.", "GK Math C1 S1 comparing real numbers"),
    ("F119", "NUM", "rule", "An exponent applies only to what it touches, so -3 squared written without parentheses is -9, while (-3) squared is 9.", "GK Math C1 S3 order of operations"),
    ("F120", "NUM", "rule", "To find what percent one number is of another, divide the part by the whole and multiply by 100.", "GK Math C1 S2 percentages"),
    ("F192", "NUM", "rule", "To write a percent as a decimal, divide by 100, so a percent below 1 stays below 0.01: 0.5% is 0.005, not 0.05.", "GK Math C1 S2 percentages"),

    # ---- GEO: Math Competency 2, geometry and measurement (pool 20, needs 12) ----
    ("F121", "GEO", "condition", "The diagonals of every rhombus, including every square, are perpendicular; a rectangle's diagonals are equal but perpendicular only if it is a square.", "GK Math C2 S1 properties of figures"),
    ("F123", "GEO", "rule", "The interior angles of a polygon with n sides sum to (n - 2) x 180 degrees, so a hexagon's sum to 720 degrees.", "GK Math C2 S1 properties of figures"),
    ("F124", "GEO", "number", "A cube or rectangular prism has 6 faces, 12 edges and 8 vertices.", "GK Math C2 S1 3D figures"),
    ("F125", "GEO", "rule", "When a figure is scaled by a factor k, lengths multiply by k, area by k squared and volume by k cubed.", "GK Math C2 S2 scale drawings and models"),
    ("F127", "GEO", "rule", "Similar figures have equal corresponding angles and proportional corresponding sides.", "GK Math C2 S2 ratio and proportion"),
    ("F128", "GEO", "number", "One square yard equals 9 square feet and one cubic yard equals 27 cubic feet.", "GK Math C2 S4 unit conversions"),
    ("F131", "GEO", "rule", "In scientific notation the first factor is at least 1 and less than 10, so 45,000 is 4.5 x 10 to the 4th.", "GK Math C2 S3 scientific notation"),
    ("F132", "GEO", "rule", "In a right triangle the legs a and b and hypotenuse c satisfy a squared + b squared = c squared, so legs of 6 and 8 give a hypotenuse of 10.", "GK Math C2 S1 properties of figures; on GK reference sheet: test use, not recall"),
    ("F133", "GEO", "rule", "The area of a triangle is one half times base times height, with the height perpendicular to the base.", "GK Math C2 S4 measurement problems; on GK reference sheet: test use, not recall"),
    ("F134", "GEO", "rule", "A circle's circumference is 2 times pi times the radius and its area is pi times the radius squared.", "GK Math C2 S4 measurement problems; on GK reference sheet: test use, not recall"),
    ("F193", "GEO", "rule", "When parallel lines are cut by a transversal, alternate interior angles, alternate exterior angles and corresponding angles are equal in measure.", "GK Math C2 S1; OpenStax Contemporary Mathematics 10.2"),
    ("F194", "GEO", "rule", "When two lines intersect, the opposite (vertical) angles are equal, and two angles that together form a straight line are supplementary, summing to 180 degrees.", "GK Math C2 S1; OpenStax Contemporary Mathematics 10.2"),

    # ---- ALG: Math Competency 3, algebraic thinking and the coordinate plane (pool 24, needs 15) ----
    ("F136", "ALG", "rule", "The distributive property multiplies every term inside the parentheses, so 3(x - 4) equals 3x - 12, not 3x - 4.", "GK Math C3 S1 equivalent expressions"),
    ("F137", "ALG", "rule", "Five less than a number n is written n - 5, not 5 - n.", "GK Math C3 S2 modelling situations"),
    ("F138", "ALG", "rule", "Multiplying or dividing both sides of an inequality by a negative number reverses the inequality sign.", "GK Math C3 S3 inequalities"),
    ("F139", "ALG", "rule", "Slope is the change in y divided by the change in x between two points on a line.", "GK Math C3 S4 slope; on GK reference sheet: test use, not recall"),
    ("F140", "ALG", "rule", "In y = mx + b, m is the slope and b is the y-intercept, the value of y when x is 0.", "GK Math C3 S4 intercepts"),
    ("F141", "ALG", "rule", "The x-intercept of a graph is found by setting y equal to 0 and solving for x.", "GK Math C3 S4 intercepts"),
    ("F142", "ALG", "rule", "A point lies on a line exactly when its coordinates make the line's equation true.", "GK Math C3 S4 additional solutions"),
    ("F143", "ALG", "rule", "A relation is a function when each input has exactly one output; a graph that a vertical line crosses twice is not a function.", "GK Math C3 S5 functions"),
    ("F144", "ALG", "rule", "Parallel lines have equal slopes, and perpendicular lines have slopes that are negative reciprocals, such as 2 and -1/2.", "GK Math C3 S6 comparing slopes"),
    ("F145", "ALG", "rule", "The line with the larger absolute value of slope is steeper; a horizontal line has slope 0 and a vertical line has undefined slope.", "GK Math C3 S6 comparing slopes"),
    ("F146", "ALG", "rule", "If a product equals zero, at least one factor is zero, so (x - 3)(x + 5) = 0 gives x = 3 or x = -5.", "GK Math C3 S3 quadratic equations"),
    ("F147", "ALG", "rule", "An equation such as x squared = 49 has two solutions, 7 and -7.", "GK Math C3 S3 quadratic equations"),
    ("F148", "ALG", "condition", "A quantity that grows by the same amount each period is linear; one that grows by the same percent or factor each period is exponential.", "GK Math C3 S7 linear and exponential models"),
    ("F149", "ALG", "rule", "Exponential growth at rate r per period from a starting amount a is a(1 + r) to the power t, so 1,000 growing 10% a year for 2 years is 1,210.", "GK Math C3 S7 exponential models"),
    ("F150", "ALG", "rule", "In a real-world linear model, the slope is the rate of change per unit and the y-intercept is the starting value, such as a fixed fee.", "GK Math C3 S7 linear models"),

    # ---- STA: Math Competency 4, probability, statistics and data (pool 16, needs 10) ----
    ("F151", "STA", "rule", "The median of an even number of ordered values is the mean of the two middle values.", "GK Math C4 S3 central tendency"),
    ("F152", "STA", "condition", "One extreme value pulls the mean toward it much more than the median, so the median better describes skewed data such as home prices.", "GK Math C4 S3 central tendency"),
    ("F153", "STA", "rule", "The range is the greatest value minus the least value, and a larger standard deviation means the data are more spread out.", "GK Math C4 S3 variability"),
    ("F154", "STA", "rule", "If a set of numbers has a known mean, their sum equals the mean times how many numbers there are.", "GK Math C4 S3 central tendency"),
    ("F155", "STA", "rule", "The probability of two independent events both happening is the product of their probabilities.", "GK Math C4 S4 probability"),
    ("F156", "STA", "condition", "When drawing without replacement, both the favorable count and the total drop by one for the second draw.", "GK Math C4 S4 probability"),
    ("F157", "STA", "rule", "If one choice can be made m ways and a second n ways, both can be made m times n ways, so 3 shirts and 4 pants make 12 outfits.", "GK Math C4 S4 counting"),
    ("F158", "STA", "number", "In a circle graph the sectors total 360 degrees, so a category of 25% has a 90-degree sector.", "GK Math C4 S1 circle graphs"),
    ("F159", "STA", "condition", "A bar graph whose vertical axis does not start at zero makes small differences between bars look large.", "GK Math C4 S2 misleading displays"),
    ("F160", "STA", "condition", "In a two-way table, the probability of A given B uses the B row or column total as the denominator, not the grand total.", "GK Math C4 S1 two-way tables"),
    ("F161", "STA", "condition", "A histogram shows how many values fall in each interval, so it cannot show the exact value of any single data point.", "GK Math C4 S1 histograms"),
]
