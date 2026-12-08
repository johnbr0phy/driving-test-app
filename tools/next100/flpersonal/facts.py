"""Fact sheet for Florida Personal Lines Agent (20-44). Source tags are the sections of sources.md."""

# (segment, topic, [(type, fact, source tag), ...])
GROUPS = [
    # I. Types of property policies
    ("PRO", "homeowners forms", [
        ("rule", "An HO-3 insures the dwelling against all perils not excluded, but insures personal property only against the perils it lists.", "SOA 4.1 Table 10; DFS homeowners overview"),
        ("rule", "An HO-5 insures personal property on the same open-perils basis as the dwelling.", "SOA 4.1 Table 10; OIR homeowners"),
        ("rule", "An HO-4 insures a renter's belongings against the same named perils as an HO-2 and has no Coverage A or B.", "SOA 4.1 Table 10 and note"),
        ("role", "An HO-6 insures the parts of the unit the owner is responsible for, such as interior walls, while the association's master policy insures the building exterior.", "SOA 4.1 Table 10; OIR homeowners HO-6"),
        ("condition", "An HO-8 covers only the basic HO-1 perils and is written for older homes whose replacement cost is far above their actual cash value.", "SOA 4.1 Table 10; OIR homeowners HO-8"),
        ("rule", "Falling objects, freezing of household systems and the weight of ice or snow are named in the HO-2 but not in the basic HO-1 or HO-8 perils.", "OIR homeowners HO-1, HO-2, HO-8"),
    ]),
    ("PRO", "dwelling forms", [
        ("rule", "With no added premium, the ISO DP-1 insures only fire, lightning and internal explosion.", "FC&S dwelling forms DP 00 01"),
        ("condition", "The extended coverage option on an ISO DP-1 adds windstorm, hail, riot, aircraft, vehicles and smoke, but vandalism needs its own separate premium.", "FC&S dwelling forms DP 00 01"),
        ("rule", "The ISO DP-2 pays for damage burglars do to the building but not for the belongings they steal.", "FC&S dwelling forms DP 00 02"),
        ("rule", "The ISO DP-3 insures the dwelling and other structures on open perils and personal property on the broad form's named perils.", "FC&S dwelling forms DP 00 03"),
    ]),
    ("PRO", "flood insurance", [
        ("number", "To be a flood under the NFIP dwelling form, water must cover at least two acres of normally dry land or at least two properties, one of them the insured's.", "NFIP Dwelling Form II.B.1"),
        ("number", "A new NFIP policy normally takes effect after a 30-day waiting period, but there is no wait when it is bought in connection with making or renewing a loan.", "DFS flood overview, waiting period"),
        ("rule", "The NFIP dwelling form does not pay additional living expenses while a flooded home is being repaired.", "NFIP Dwelling Form V.A.5"),
        ("rule", "In a basement, NFIP contents coverage is limited to portable or window air conditioners, clothes washers and dryers, food freezers other than walk-in ones, and food in any freezer. The items must be installed where they are used and connected to power if they need it.", "NFIP Dwelling Form III.B.5"),
        ("number", "NFIP building coverage extends to a detached garage for up to 10% of the dwelling limit, and using it reduces that limit.", "NFIP Dwelling Form III.A.3"),
        ("rule", "NFIP contents losses are always settled at actual cash value, even in a principal residence.", "NFIP Dwelling Form VII.R.4.e"),
        ("number", "The NFIP dwelling form pays at most $2,500 in any one loss for jewelry, furs, artwork and collectibles combined.", "NFIP Dwelling Form III.B.8"),
        ("rule", "A flood that damages both an NFIP-insured building and its contents triggers two separate deductibles.", "NFIP Dwelling Form VI.B"),
    ]),
    ("PRO", "other property coverages", [
        ("rule", "The standard HO-3 earth movement exclusion takes in landslide, sinkhole and subsidence as well as earthquake.", "SOA 4.3 Section I exclusions"),
        ("number", "Under the ISO dwelling earthquake endorsement, all shocks within a 72-hour period count as one earthquake.", "FC&S dwelling forms DP 04 69"),
        ("role", "A floater that insures listed jewelry or collectibles wherever they are taken is classed as inland marine insurance.", "NAIC glossary, inland marine"),
        ("condition", "On a Florida mobile home, the full insured amount is due after a total loss only if the owner elected stated value coverage when the policy began.", "F.S. 627.702(6)"),
        ("rule", "The NFIP dwelling form never insures boats or their equipment, even when they are stored in the insured garage.", "NFIP Dwelling Form IV.13"),
    ]),
    # II. Types of casualty policies
    ("CAS", "auto liability", [
        ("sequence", "Split auto liability limits are stated in the order bodily injury per person, bodily injury per accident, property damage per accident.", "SOA 3.3 Limit of Liability"),
        None,  # F025 cut by the fact gate
        ("rule", "When an insured drives in a state with higher minimum liability limits than the policy shows, the Personal Auto Policy pays up to that state's minimum.", "SOA 3.3 Out of State Coverage"),
        ("rule", "Under the Personal Auto Policy, interest that builds up before a judgment counts against the liability limit, while interest after the judgment is paid in addition to it.", "SOA 3.3 prejudgment interest note"),
        ("sequence", "When an insured causes a crash in a borrowed car, the car owner's policy pays first and the driver's own policy is excess.", "SOA 3.3 Other Insurance"),
    ]),
    ("CAS", "medical payments and uninsured motorists", [
        ("rule", "Medical payments coverage follows the named insured outside the car, so it pays when a vehicle hits the insured as a pedestrian.", "SOA 3.4; DFS auto toolkit p. 7"),
        ("rule", "In Florida, medical payments coverage can pay the 20% of medical bills that basic PIP leaves unpaid and any PIP deductible.", "DFS auto toolkit p. 7"),
        ("rule", "The standard Personal Auto Policy's uninsured motorists coverage pays for bodily injury, not for damage to the insured's car.", "SOA 3.5"),
        ("condition", "An at-fault driver's car counts as uninsured when it had liability insurance but that insurer has become insolvent.", "SOA 3.5; F.S. 627.727(3)"),
        None,  # F033 cut by the fact gate
    ]),
    ("CAS", "damage to your auto", [
        ("rule", "Hitting a deer is an other-than-collision loss, while a rollover with no other vehicle involved is a collision loss.", "SOA 3.6 Table 4; DFS auto toolkit p. 8"),
        ("rule", "If one accident damages two covered autos with different deductibles, the Personal Auto Policy applies only the highest deductible.", "SOA 3.6 Insuring Agreement"),
        ("number", "After a total theft, the Personal Auto Policy starts paying transportation expenses after 48 hours; after other covered losses it starts after 24 hours.", "SOA 3.6 Transportation Expenses"),
        ("rule", "A totaled car is settled at actual cash value, so a loan balance above that value is paid only if GAP or loan/lease coverage was bought.", "DFS auto toolkit, GAP; SOA 3.9 Table 6"),
        ("condition", "Tire wear and mechanical breakdown, excluded under Part D of the Personal Auto Policy, are covered if they result from the total theft of the car.", "SOA 3.6 Exclusions"),
    ]),
    ("CAS", "insureds and covered autos", [
        ("rule", "A foster child who lives in the named insured's household is a family member under the Personal Auto Policy.", "SOA 3.2 Table 2"),
        ("condition", "A borrowed car is a covered auto as a temporary substitute only when the insured's own car is out of use through breakdown, repair, servicing, loss or destruction.", "SOA 3.2 Table 2"),
        ("condition", "Physical damage coverage does not extend to a non-owned car that is available for the insured's regular use.", "SOA 3.6 not-owned auto note"),
        ("role", "A named non-owner endorsement gives liability, medical payments and uninsured motorists coverage to a driver who owns no car.", "SOA 3.9 Table 6"),
    ]),
    ("CAS", "auto exclusions and umbrella", [
        ("condition", "The Personal Auto Policy's livery exclusion applies from the time a rideshare driver logs into the app, not only while a passenger is in the car.", "SOA 3.9 transportation network"),
        ("rule", "Part A of the standard Personal Auto Policy excludes liability from using a vehicle with fewer than four wheels.", "SOA 3.3 Exclusions"),
        ("number", "The Limited Mexico endorsement applies only within 25 miles of the U.S. border on trips of 10 days or less.", "SOA 3.9 Table 6"),
        ("rule", "A personal umbrella can drop down and act as primary insurance for a claim, such as libel, that the homeowners policy does not cover.", "SOA 10.3"),
        None,  # F047 cut by the fact gate
    ]),
    # III. Terms and related concepts
    ("CON", "risk and insurable interest", [
        ("definition", "A pure risk can end only in a loss or no loss; a risk that could also bring a gain is not a pure risk.", "NAIC glossary, pure risk"),
        ("definition", "A hazard raises the chance or size of a loss, while a peril is what causes it, so faulty wiring is a hazard and fire is the peril.", "NAIC glossary, hazard and peril"),
        ("definition", "Adverse selection is the tendency of people with above-average chances of loss to seek more insurance than lower-risk people.", "NAIC glossary, adverse selection"),
        ("condition", "Florida property insurance can be enforced only for someone who has an insurable interest in the property at the time of the loss.", "F.S. 627.405(1)"),
        ("rule", "In Florida, an insurable interest in property is measured by how much the insured would be harmed financially by its loss, not by the policy limit.", "F.S. 627.405(3)"),
        None,  # F053 cut by the fact gate
    ]),
    ("CON", "loss valuation", [
        ("number", "Actual cash value is the cost to replace the property at the time of loss minus its depreciation.", "NFIP Dwelling Form II.C.2; NAIC glossary, ACV"),
        ("rule", "An unendorsed HO-3 settles personal property at actual cash value even though it can settle the dwelling at replacement cost.", "SOA 4.3 Loss Settlement"),
        ("rule", "Florida's valued policy law makes the insurer pay the full insured amount when a covered peril totally destroys a building.", "F.S. 627.702(1)(a)"),
        ("condition", "Florida's valued policy law does not apply when two or more buildings are insured under a blanket form for one amount.", "F.S. 627.702(3)(b)"),
        ("condition", "If a covered and a noncovered peril combine to destroy a Florida home, the insurer owes only the part caused by the covered peril, unless that peril alone would have destroyed it.", "F.S. 627.702(1)(b)"),
        None,  # F059 cut by the fact gate
        None,  # F060 cut by the fact gate
    ]),
    ("CON", "deductibles and limits", [
        ("rule", "If two or more HO-3 deductibles apply to the same loss, only the highest one is taken.", "SOA 4.3 Table 13 Deductible"),
        ("rule", "The homeowners personal liability limit applies per occurrence and does not rise with the number of people injured.", "SOA 4.4 Table 16"),
        ("definition", "An aggregate limit is the most an insurer will pay for all covered losses during the policy period.", "NAIC glossary, aggregate"),
    ]),
    ("CON", "insurance to value", [
        ("number", "An HO-3 settles a dwelling loss at replacement cost only if the dwelling is insured for at least 80% of its full replacement cost.", "SOA 4.3 Loss Settlement"),
        ("number", "Under a coinsurance clause, the loss is multiplied by the insurance carried divided by the insurance required.", "SOA 6 Coinsurance; DFS home FAQ"),
        ("rule", "An HO-3 dwelling insured below the 80% requirement is paid the greater of actual cash value or the proportional share of replacement cost, up to the limit.", "SOA 4.3 Loss Settlement"),
    ]),
    ("CON", "cause and kind of loss", [
        ("rule", "Courts commonly decide whether an act is the proximate cause of harm by asking whether the harm was a foreseeable result of it.", "LII Wex proximate cause"),
        ("condition", "The NFIP covers a sewer backup only when there is a flood in the area and that flood is the proximate cause of the backup.", "NFIP Dwelling Form V.D.5"),
        ("rule", "Continuous or repeated exposure to harmful conditions counts as an occurrence, so the event need not be sudden.", "NAIC glossary, occurrence"),
        ("rule", "Burned furniture is a direct loss, while the hotel bills that follow a fire are an indirect loss.", "NAIC glossary, direct loss; NFIP Dwelling Form V.A"),
    ]),
    ("CON", "negligence and liability", [
        ("rule", "Failing to act is negligence only when the person had a legal duty to act.", "LII Wex negligence"),
        ("rule", "Strict liability makes a person responsible without proof of carelessness or intent, as with defective products and abnormally dangerous activities.", "LII Wex strict liability"),
        ("role", "Vicarious liability makes one party answer for another's act because of their relationship, as when an employer pays for an employee's negligence.", "LII Wex vicarious liability"),
        ("rule", "A Florida dog owner is liable for a bite to a person lawfully present even if the dog had never shown viciousness before.", "F.S. 767.04"),
        ("condition", "A readable \"Bad Dog\" sign can protect a Florida owner from bite liability at home, but not when the person bitten is under age 6.", "F.S. 767.04"),
    ]),
    ("CON", "damages", [
        ("rule", "Medical bills and lost wages are special damages, while pain and suffering is general damages.", "LII Wex special damages"),
        ("number", "Florida's standard cap on punitive damages is the greater of three times compensatory damages or $500,000.", "F.S. 768.73(1)(a)"),
        ("condition", "Florida's punitive damages cap does not apply when the defendant specifically intended to harm the claimant and did so.", "F.S. 768.73(1)(c)"),
    ]),
    ("CON", "burglary, robbery and theft", [
        ("condition", "Under Florida law, entering a home without permission to commit a crime inside is burglary even if nothing is stolen.", "F.S. 810.02(1)(b)1"),
        ("condition", "Under Florida law, hiding in a store after it closes in order to steal is burglary even though the person entered lawfully.", "F.S. 810.02(1)(b)2"),
        ("rule", "Under Florida law, robbery is taking property from a person or a person's custody by force, violence, assault or fear.", "F.S. 812.13(1)"),
        ("rule", "Under Florida law, knowingly taking property with intent to deprive the owner only temporarily is still theft.", "F.S. 812.014(1)"),
    ]),
    ("CON", "vacancy", [
        ("rule", "A furnished home whose owners are away for the season is unoccupied; a home without people or furnishings is vacant.", "FC&S vacancy article"),
        ("number", "ISO dwelling forms stop covering vandalism once the dwelling has been vacant for more than 60 consecutive days.", "FC&S dwelling forms, vacancy"),
        ("condition", "Under the ISO dwelling forms, a dwelling being built is not treated as vacant.", "FC&S dwelling forms DP 00 01"),
        ("condition", "The ISO DP-2 covers freezing only if the insured kept the heat on or drained the water system, whether or not the home was vacant.", "FC&S dwelling forms DP 00 02"),
    ]),
    ("CON", "binders, endorsements and certificates", [
        ("number", "A Florida insurer must give 5 days' notice to cancel an auto insurance binder, unless a policy or another binder replaces it.", "F.S. 627.420 (for ss. 627.728 and 627.7281)"),
        ("condition", "A Florida binder is subject to the full cancellation and nonrenewal notice rules only if it lasts more than 60 days.", "F.S. 627.420"),
        ("rule", "When an endorsement conflicts with the standard policy wording, the endorsement controls.", "SOA 3.9"),
        ("rule", "A Florida agent may not charge a customer for issuing a certificate of insurance.", "DFS general lines compliance, certificates"),
    ]),
    ("CON", "application statements", [
        ("rule", "In Florida, statements an applicant makes in an insurance application are treated as representations, not warranties.", "F.S. 627.409(1)"),
        ("condition", "An innocent misstatement on a Florida application can still defeat a claim if it was material to the insurer's acceptance of the risk.", "F.S. 627.409(1)(a)"),
        ("number", "Once a Florida residential property policy has been in effect more than 90 days, a claim cannot be denied over credit information available in public records.", "F.S. 627.409(3)"),
        None,  # F094 cut by the fact gate
    ]),
    ("CON", "premium and coverage terms", [
        ("rule", "A deposit premium is based on estimated exposures, and the final premium is set by an audit of actual exposures.", "SOA 7.1 and 8 Premium Audit"),
        ("definition", "Unearned premium is the part already paid for coverage the insurer has not yet provided.", "NAIC glossary, unearned premium"),
        ("definition", "Blanket insurance puts more than one location or class of property under the same coverage instead of listing each with its own amount.", "NAIC glossary, blanket coverage"),
    ]),
    ("CON", "credit reports and adverse action", [
        ("condition", "Under the Fair Credit Reporting Act, raising an insurance charge because of a consumer report is an adverse action, just as a denial is.", "15 USC 1681a(k)(1)(B)(i)"),
        ("condition", "The Fair Credit Reporting Act requires an adverse action notice even when the consumer report was only part of the reason.", "15 USC 1681m(a)"),
        ("number", "After an adverse action notice, the consumer has 60 days to ask the reporting agency for a free copy of the report.", "15 USC 1681m(a)(4)"),
        ("role", "An adverse action notice tells the consumer that the reporting agency did not make the decision and cannot explain the reasons for it.", "15 USC 1681m(a)(3)(B)"),
    ]),
    # IV. Policy provisions and contract law
    ("PRV", "coverage grants and exclusions", [
        ("rule", "Under the Personal Auto Policy liability agreement, the insurer decides whether to settle or defend a claim.", "SOA 3.3 Insuring Agreement"),
        ("condition", "The HO-3 excludes destruction of property by government order, except when it is done to stop a fire from spreading.", "SOA 4.3 Section I exclusions"),
        ("number", "When officials bar an insured from a home because a covered peril damaged a neighboring one, HO-3 loss of use coverage lasts at most two weeks.", "SOA 4.3 Coverage D"),
        ("condition", "The HO-3 excludes loss caused by a power failure that starts away from the residence premises.", "SOA 4.3 Section I exclusions"),
        ("rule", "The HO-3 severability condition applies the liability coverage separately to each insured without raising the limit per occurrence.", "SOA 4.4 Table 16 Severability"),
    ]),
    ("PRV", "duties after a loss", [
        None,  # F107 cut by the fact gate
        None,  # F108 cut by the fact gate
        ("rule", "A payment the insured volunteers to an injured person under homeowners liability coverage is at the insured's own expense.", "SOA 4.4 Table 16 Duties After Occurrence"),
        ("role", "A person claiming homeowners medical payments to others must submit to physical exams by a doctor the insurer chooses.", "SOA 4.4 Duties of an Injured Person"),
    ]),
    ("PRV", "insurer obligations and supplementary payments", [
        ("rule", "Under the Personal Auto Policy, bail bond costs and appeal bond premiums are supplementary payments that do not reduce the liability limit.", "SOA 3.3 Supplementary Payments"),
        ("condition", "An auto insurer's duty to defend ends once its liability limit has been used up by judgments or settlements.", "SOA 3.3 Insuring Agreement"),
        ("rule", "An insured's bankruptcy does not release the insurer from paying a covered liability claim.", "SOA 3.8 Bankruptcy; 4.4 Bankruptcy"),
        ("rule", "In Florida, an insurer does not waive its policy defenses by acknowledging notice of a claim, furnishing proof of loss forms or investigating.", "F.S. 627.426(1)"),
        ("number", "A Florida liability insurer must send written notice reserving its rights within 30 days after it knew or should have known of a coverage defense.", "F.S. 627.426(2)(a)"),
        ("number", "A Florida liability insurer must disclose its insured's limits and policy defenses within 30 days of a claimant's written request.", "F.S. 627.4137(1)"),
    ]),
    ("PRV", "mortgagee rights", [
        ("rule", "Under the HO-3 mortgage clause, a named mortgagee can still collect when the owner's claim is denied for arson.", "SOA 4.3 Mortgage Clause"),
        ("rule", "The HO-3 pays Coverage A and B losses to the insured and the named mortgagee together.", "SOA 4.3 Mortgage Clause"),
        ("number", "If the NFIP insurer cancels a policy, coverage continues for the mortgagee alone for 30 days after the mortgagee is notified.", "NFIP Dwelling Form VII.N.6"),
        ("rule", "An NFIP insurer that pays the mortgagee but denies the owner takes over the mortgagee's rights against the owner under the mortgage.", "NFIP Dwelling Form VII.N.7"),
    ]),
    ("PRV", "proof of loss and notice", [
        ("number", "An NFIP insured must send a signed and sworn proof of loss within 60 days after the loss.", "NFIP Dwelling Form VII.G.4"),
        ("condition", "The NFIP proof of loss deadline still runs when the adjuster never supplies a form.", "NFIP Dwelling Form VII.G.7"),
        ("role", "An NFIP adjuster investigates the claim but has no authority to approve or deny it.", "NFIP Dwelling Form VII.G.8"),
        None,  # F124 cut by the fact gate
    ]),
    ("PRV", "appraisal", [
        ("condition", "Policy appraisal settles a disagreement over the amount of a loss, not over whether the loss is covered.", "NFIP Dwelling Form VII.M; SOA 4.3 Appraisal"),
        ("rule", "In an appraisal, each side pays its own appraiser and the two sides split the umpire's cost equally.", "NFIP Dwelling Form VII.M"),
        ("rule", "Under the NFIP appraisal clause, an amount agreed by any two of the two appraisers and the umpire is binding.", "NFIP Dwelling Form VII.M"),
    ]),
    ("PRV", "other insurance and subrogation", [
        ("number", "When two HO-3 policies cover the same property loss, each pays in the proportion its limit bears to the total limits.", "SOA 4.3 Table 13 Other Insurance"),
        ("rule", "Homeowners personal liability coverage is excess over other collectible insurance, unless the other policy was written as excess.", "SOA 4.4 Other Insurance"),
        ("rule", "When two auto policies from the same insurer cover one accident, the most paid is the highest limit under any one of them.", "SOA 3.8 Two or More Auto Policies"),
        ("condition", "A homeowner may waive recovery rights against another party in writing before a loss without harming coverage.", "SOA 4.5 Subrogation"),
        ("sequence", "An NFIP insured who recovers money from the person who caused the loss must repay the insurer before keeping any of it.", "NFIP Dwelling Form VII.P"),
    ]),
    ("PRV", "contract law", [
        ("definition", "An enforceable contract needs mutual assent, consideration, capacity and a lawful purpose.", "LII Wex contract"),
        ("rule", "An unclear term in an insurance policy is read against the insurer because the insurer wrote the contract.", "LII Wex adhesion contract"),
        ("number", "In Florida, a minor who is at least 15, counted by the nearest birthday, can make an insurance contract and cannot cancel it just because of age.", "F.S. 627.406(2)"),
        ("number", "A Florida policy must be delivered to the insured no later than 60 days after coverage takes effect.", "F.S. 627.421(1)"),
    ]),
    ("PRV", "underwriting information", [
        ("definition", "An investigative consumer report is one whose information about character or lifestyle comes from interviews with neighbors, friends or associates.", "15 USC 1681a(e)"),
        ("definition", "A four-point inspection of an older Florida home looks at the roof, plumbing, electrical wiring, and heating and air.", "DFS homeowners overview, inspections"),
        ("rule", "A Florida personal lines insurer may not refuse coverage solely because of an applicant's credit report or score.", "F.S. 626.9741(4)"),
        None,  # F140 cut by the fact gate
        ("rule", "A CLUE report shows an insurer an applicant's past auto and property claims.", "DFS auto overview, CLUE"),
    ]),
    ("PRV", "privacy and terrorism acts", [
        None,  # F142 cut by the fact gate
        ("condition", "The Gramm-Leach-Bliley opt-out does not apply to a nonaffiliated company that performs services for the institution under a confidentiality contract.", "15 USC 6802(b)(2)"),
        ("role", "The Secretary of the Treasury certifies an act of terrorism under the Terrorism Risk Insurance Act.", "15 USC 6701 note, TRIA sec. 102"),
        ("rule", "The Terrorism Risk Insurance Act's requirement to offer terrorism coverage applies to commercial property and casualty policies, not to homeowners or personal auto policies.", "15 USC 6701 note, TRIA secs. 102, 103"),
        None,  # F146 cut by the fact gate
    ]),
    ("PRV", "settlement, territory and policy changes", [
        ("rule", "When one item of a pair is lost, the HO-3 lets the insurer restore the pair or pay the difference in its actual cash value before and after the loss.", "SOA 4.3 Table 13 Pair or Set"),
        ("rule", "An insured cannot abandon damaged property to the insurer and demand its full value.", "SOA 4.3 Abandonment; NFIP Dwelling Form VII.K"),
        ("number", "Before accepting an at-fault driver's settlement, a Florida insured must notify the uninsured motorist insurer, which has 30 days to approve it or preserve its subrogation rights.", "F.S. 627.727(6)"),
        ("rule", "The Personal Auto Policy applies in the United States, its territories, Puerto Rico and Canada, but not in Mexico.", "SOA 3.8 Policy Period and Territory"),
        ("rule", "HO-3 personal property coverage applies anywhere in the world.", "SOA 4.3 Coverage C"),
        ("rule", "Under a liberalization clause, a broadening of coverage made without extra premium applies to existing policies at once.", "SOA 4.5 Liberalization; NFIP Dwelling Form IX"),
    ]),
    # Florida law common to all lines
    ("COM", "regulators and their duties", [
        ("role", "Florida's Financial Services Commission is made up of the Governor, the Attorney General, the Chief Financial Officer and the Commissioner of Agriculture.", "F.S. 20.121(3)"),
        ("role", "In Florida, the Office of Insurance Regulation handles insurers' rates, forms and solvency, while the Department of Financial Services licenses agents.", "F.S. 20.121(2) and (3)(a)"),
        None,  # F155 cut by the fact gate
        ("number", "A Florida licensee must answer a written request from the Division of Consumer Services within 14 days.", "F.S. 624.307(10)"),
        ("role", "The insurer being examined pays for a Florida market conduct examination.", "F.S. 624.3161"),
    ]),
    ("COM", "kinds of insurers", [
        ("definition", "In Florida, an insurer formed under the laws of Georgia is a foreign insurer, and one formed in Canada is an alien insurer.", "F.S. 624.06"),
        ("role", "An authorized insurer in Florida holds a certificate of authority issued by the Office of Insurance Regulation.", "F.S. 624.09"),
        ("definition", "A mutual insurer is owned by its policyholders, while a stock insurer is owned by stockholders.", "NAIC glossary, mutual and stock"),
    ]),
    ("COM", "licensing and appointments", [
        ("number", "A Florida agent's appointment is renewed every 24 months.", "F.S. 626.381"),
        ("number", "A Florida licensee who goes 48 months without an appointment for a class of business must qualify again as a first-time applicant.", "F.S. 626.431"),
        ("number", "A Florida personal lines agent licensed under six years needs 24 hours of continuing education every two years, four of them in the law and ethics update course.", "F.S. 626.2815(3); DFS education page"),
        ("number", "A Florida agent must tell the department of a new address, phone number or email within 30 days.", "F.S. 626.551"),
        ("number", "A Florida agent who pleads no contest to a felony must report it to the department within 30 days.", "F.S. 626.621; 626.451"),
        ("role", "An unaffiliated insurance agent in Florida appoints himself or herself and is paid a fee set by written contract, not commissions from insurers.", "F.S. 626.015; DFS general lines compliance"),
    ]),
    ("COM", "agent duties, records and pay", [
        ("number", "A Florida general lines agent must keep policy records for at least five years after the policy expires.", "F.S. 626.748"),
        ("number", "Records of premium payments must be kept for at least three years after payment in Florida.", "F.S. 626.561(2)"),
        ("condition", "A Florida agent must keep premiums in a separate account when they belong to an insurer the agent is not appointed with, other than a surplus lines insurer.", "F.S. 626.561(1)"),
        ("number", "Florida agents may give a customer or prospect advertising gifts worth up to $100 in total per calendar year.", "F.S. 626.9541(1)(m)"),
        ("condition", "A Florida agent may pay an unlicensed person for a referral only if the fee does not depend on whether the person referred buys insurance.", "F.S. 626.112(8)"),
        ("condition", "A Florida agent may rebate commission only under a schedule filed with the insurer and offered to all insureds in the same actuarial class.", "F.S. 626.572(1)"),
    ]),
    ("COM", "guaranty association", [
        ("number", "The Florida Insurance Guaranty Association pays up to $300,000 on a covered claim, plus up to $200,000 more for the structure and contents under a homeowners policy.", "F.S. 631.57(1)(a)"),
        ("rule", "The Florida Insurance Guaranty Association does not pay claims under surplus lines policies.", "F.S. 631.52; 626.924"),
        ("condition", "The Florida Insurance Guaranty Association covers losses that occur within 30 days after the insurer is found insolvent, if the policy has not ended sooner.", "F.S. 631.57(1)(a)"),
    ]),
    ("COM", "unfair trade practices", [
        ("definition", "Sliding is adding an ancillary product without the customer's informed consent or by saying the law requires it.", "F.S. 626.9541(1)(z)"),
        ("definition", "Twisting is using a misleading comparison to get someone to drop or replace a policy.", "F.S. 626.9541(1)(l)"),
        ("definition", "Churning uses the values in an existing policy to buy another from the same insurer in order to earn extra compensation.", "F.S. 626.9541(1)(aa)"),
        ("number", "A Florida agent is presumed to be writing unlawful controlled business when it produces more than 50% of commissions in a 12-month period.", "F.S. 626.730"),
        None,  # F180 cut by the fact gate
    ]),
    # Florida law pertinent to personal lines
    ("LAW", "cancellation and nonrenewal", [
        ("number", "A Florida insurer must generally give a homeowner 120 days' notice of nonrenewal.", "F.S. 627.4133(2)(b); OIR forms checklist"),
        ("number", "A Florida insurer must give a homeowner 20 days' notice to cancel during the policy's first 60 days for a reason other than nonpayment, unless there was a material misstatement or a failure to meet the insurer's underwriting requirements.", "F.S. 627.4133(2)(b)2"),
        ("number", "A Florida insurer must give 10 days' notice to cancel a homeowners or personal auto policy for nonpayment of premium.", "F.S. 627.4133(2)(b)1; 627.728(3)"),
        ("number", "A Florida personal auto insurer must give at least 45 days' notice of nonrenewal.", "F.S. 627.728(4)(a)"),
        ("number", "A Florida auto insurer that cancels a policy must refund 100% of the unearned premium, but may keep up to 10% of it when the insured cancels.", "F.S. 627.7283"),
    ]),
    ("LAW", "property claims and disputes", [
        ("number", "A Florida residential property insurer must pay or deny a claim within 60 days after receiving notice of it.", "F.S. 627.70131(7)(a)"),
        ("number", "A Florida residential property insurer must acknowledge a claim communication within 7 calendar days.", "F.S. 627.70131(1)(a)"),
        ("number", "Notice of a new Florida property claim is due within 1 year after the date of loss, and notice of a supplemental claim within 18 months.", "F.S. 627.70132(2)"),
        ("role", "The insurer pays for a Florida residential property mediation conference, unless the policyholder misses it and it must be rescheduled.", "F.S. 627.7015(3)"),
        ("sequence", "On a Florida homeowners replacement cost claim, the insurer first pays at least actual cash value less the deductible, then the rest as repairs are done.", "F.S. 627.7011(3)(a)"),
    ]),
    ("LAW", "hurricane, windstorm and roofs", [
        ("number", "For Florida hurricane coverage, the hurricane period ends 72 hours after the last hurricane watch or warning for any part of the state ends.", "F.S. 627.4025(2)(c)"),
        ("rule", "A Florida homeowner's hurricane deductible applies once per calendar year, not in full to each storm with the same insurer.", "F.S. 627.701(5)(a)"),
        ("number", "The hurricane deductible choices Florida law generally requires are $500 and 2%, 5% and 10% of the dwelling limit.", "F.S. 627.701(3)(a)"),
        None,  # F194 cut by the fact gate
        ("number", "A Florida insurer may not refuse a homeowners policy solely because of roof age if the roof is less than 15 years old.", "F.S. 627.7011(5)(b)"),
    ]),
    ("LAW", "ground collapse, mold and condos", [
        ("condition", "Catastrophic ground cover collapse in Florida requires that the building be condemned and ordered vacated, not only that it be damaged.", "F.S. 627.706(2)(a)"),
        ("rule", "Florida homeowners insurers must include catastrophic ground cover collapse coverage but only have to offer sinkhole coverage for extra premium.", "F.S. 627.706(1); OIR forms checklist"),
        None,  # F198 cut by the fact gate
        ("number", "A Florida condominium unit owner's policy must include at least $2,000 of property loss assessment coverage.", "F.S. 627.714(1)"),
    ]),
    ("LAW", "Citizens, surplus lines and flood", [
        ("number", "A new applicant can get a Citizens homeowners policy despite a private insurer's offer only if that offer costs more than 20% above Citizens' premium.", "F.S. 627.351(6)(c)5.a"),
        ("condition", "Citizens requires flood insurance on personal residential policies that cover wind, except those written on condominium unit owner forms, from January 1, 2027.", "F.S. 627.351(6)(aa)"),
        ("rule", "Florida surplus lines coverage may not be exported at a premium rate below the one most authorized insurers use for similar coverage.", "F.S. 626.916(1)"),
        None,  # F203 cut by the fact gate
    ]),
    ("LAW", "personal injury protection", [
        ("number", "Florida PIP pays 80% of reasonable medical expenses and 60% of lost income.", "F.S. 627.736(1)(a), (b)"),
        ("number", "Florida PIP pays medical benefits only if the injured person first gets care within 14 days after the accident.", "F.S. 627.736(1)(a)"),
        ("number", "Florida PIP medical benefits are limited to $2,500 when a provider finds no emergency medical condition.", "F.S. 627.736(1)(a)4"),
        ("rule", "Florida does not require PIP on motorcycles, because the no-fault law covers vehicles with four or more wheels.", "F.S. 627.732(3); DFS auto toolkit, motorcycles"),
    ]),
    ("LAW", "auto limits and uninsured motorists", [
        ("number", "Florida requires every owner of a registered four-wheel vehicle to carry at least $10,000 of property damage liability.", "F.S. 324.022(1)"),
        ("number", "Florida's bodily injury limits for proof of financial responsibility are $10,000 for one person and $20,000 for one crash.", "F.S. 324.021(7)"),
        ("number", "After a DUI conviction, a Florida driver must carry liability limits of $100,000/$300,000 for bodily injury and $50,000 for property damage.", "F.S. 324.023"),
        ("rule", "Uninsured motorist coverage in Florida equals the bodily injury liability limits unless a named insured rejects it or picks lower limits on an approved form.", "F.S. 627.727(1), (2)"),
        None,  # F212 cut by the fact gate
        ("rule", "In Florida, a comprehensive deductible does not apply to windshield damage.", "F.S. 627.7288"),
    ]),
    ("LAW", "fault, joint underwriting and premium finance", [
        ("condition", "In a Florida negligence suit, a person more than 50% at fault for his or her own harm recovers nothing.", "F.S. 768.81(6)"),
        ("condition", "Florida's auto joint underwriting plan insures applicants who are entitled to auto insurance in good faith but cannot get it through ordinary methods.", "F.S. 627.351(1)"),
        ("number", "A Florida premium finance company must mail the insured notice at least 10 days before it asks the insurer to cancel for a missed installment.", "F.S. 627.848(1)"),
    ]),
]

# Ids count every row, so a cut fact leaves None in its place and the other ids never move.
FACTS = []
TOPICS = {}
_n = 0
for _seg, _topic, _rows in GROUPS:
    for _row in _rows:
        _n += 1
        if _row is None:
            continue
        _type, _text, _tag = _row
        _id = f"F{_n:03d}"
        FACTS.append((_id, _seg, _type, _text, _tag))
        TOPICS[_id] = _topic
