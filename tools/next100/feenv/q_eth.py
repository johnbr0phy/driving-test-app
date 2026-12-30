"""Original FE Environmental practice problems. Source tags refer to facts.py."""

Q = [
    # Form 1
    (
        "A client overrides a licensed consultant's warning, endangering residents. Whom must the consultant notify under NCEES Model Rules?",
        'Client and relevant public authority',
        ['Client and construction insurer', 'Project insurer and relevant public authority', 'Relevant public authority and site contractor'],
        'When an override puts the public in danger, the licensee must alert the employer or client and any other appropriate authority. Telling an insurer does not satisfy the duty to notify that authority.',
        'F026 [model] 240.15 A.3',
    ),
    (
        'Two utilities want to pay one licensee for the same project. What do NCEES Model Rules require?',
        'Full disclosure and written consent of all',
        ['All parties notified and fees invoiced separately', "Full disclosure and everyone's verbal agreement", 'Separate invoices and written notice to both'],
        'Compensation from multiple parties on the same project requires full disclosure and written agreement from everyone with an interest. Sending written notice establishes disclosure but leaves consent unresolved.',
        'F032 [model] 240.15 B.7',
    ),
    (
        'Pumps differ in lifespan and output. Which functional unit supports a fair life cycle comparison?',
        'Delivering 1,000 m³ against 20 m head',
        ['Operating one pump for 2,000 hours', 'Consuming 1,000 kWh at the pump motor', 'Installing one complete pumping unit'],
        'A functional unit fixes the service provided. Stating both the volume delivered and the head fixes useful pumping work. Equal operating hours could move different volumes, and equal energy inputs could deliver different services.',
        'F037 [ub54] Step 1, functional units',
    ),
    # Form 2
    (
        'A quarry shareholder speaks publicly for its operator as a licensed engineer. What disclosure do NCEES Model Rules require?',
        'Operator represented and ownership interest',
        ['Operator represented and study methods', 'Ownership interest and technical review method', 'Speaking fee and reviewing agency'],
        "When an interested party sponsors an engineering argument, the speaker must name the party represented and reveal personal interests. Naming the quarry operator alone leaves the licensee's ownership interest undisclosed.",
        'F027 [model] 240.15 A.6',
    ),
    ("A municipal water board offers a contract to a firm whose principal sits on that board. Which response fits NCEES Model Rules?",
     "Decline while the principal serves",
     ["Accept once the principal abstains", "Defer acceptance until a public bid review", "Accept with written conflict disclosure"],
     "Under the model, a firm cannot take a professional contract from a public body on which its principal serves. Abstention addresses the principal's voting conflict but leaves the firm's contract restriction in place.",
     "F033 [model] 240.15 B.8"),
    (
        'In a cradle-to-gate study of steel pipe production, which energy use falls inside the boundary?',
        "Firing the factory's coating oven",
        ['Powering trench pumps during installation', 'Running leak detection during service', 'Melting recovered pipe after removal'],
        'The factory gate marks the end of this production boundary. Coating the pipe occurs before shipment. Installation, operation and recycling after use occur beyond that boundary.',
        'F038 [ub54] Terminology',
    ),
    # Form 3
    (
        'A licensee reasonably suspects an engineering practice violation. Which report do NCEES Model Rules require?',
        'Report to the licensing board',
        ["Report to the firm's insurer", 'Report to the state prosecutor', 'Report to the professional society'],
        'Reason to believe a violation occurred triggers reporting to the licensing board. The model allows an additional report to legal authorities, so notifying a prosecutor alone leaves the board reporting duty unmet.',
        'F028 [model] 240.15 A.8',
    ),
    (
        'Another licensee takes charge of revising a signed, sealed plan. Which revision record meets NCEES Model Rules?',
        'Dated change notes signed and sealed by the reviser',
        ['Dated change notes signed and sealed by the original designer', 'Revised seal and signature on a routing slip', 'Signed change notes with date and client stamp'],
        'Every revision needs a description and date. When a different licensee takes charge of the changes, that licensee must sign and seal the revisions. The original seal covers the earlier work.',
        'F034 [model] 240.20 E',
    ),
    (
        'An analyst totals fuel, steel and emissions by pipeline life cycle stage. Which task is underway?',
        'Compiling the inventory',
        ['Selecting the system boundary', 'Characterizing climate impacts', 'Interpreting improvement options'],
        'An inventory records physical flows into and out of each stage. Counting emitted carbon dioxide belongs there. Converting several emissions to a common measure of warming impact would be impact analysis.',
        'F039 [ub54] Life Cycle Assessment, steps 2 and 3',
    ),
    # Form 4
    (
        "A licensee finds a peer's spillway error threatening public safety. If contact is lawful, what do NCEES Model Rules require?",
        'Make reasonable efforts to inform the designer',
        ['Seek client approval before contacting the peer', 'Obtain formal mediation before notifying the peer', 'Await independent confirmation before contact'],
        'The model calls for a reasonable effort to inform the responsible peer about a suspected material error that could affect public welfare, unless law bars contact. It does not require an outside panel to confirm the error first.',
        'F029 [model] 240.15 C.4',
    ),
    (
        'Under NCEES Model Rules, what permits one licensee to coordinate a treatment plant design across several engineering disciplines?',
        'Responsible licensees sign and seal their segments',
        ['Discipline leads initial the master drawing', 'An outside auditor approves each technical section', 'Discipline leads delegate their sealing authority'],
        'Coordination can sit with one professional while technical responsibility remains with the people who prepared the segments. Each responsible licensee must sign and seal their own segment. A delegation letter cannot transfer that duty.',
        'F031 [model] 240.15 B.3',
    ),
    (
        'A completed life cycle analysis identifies drying as the largest energy demand. Which action belongs to interpretation?',
        'Assess heat recovery as an improvement',
        ['Record drying electricity consumption', 'Choose which processing stages to study', 'Convert emissions into warming impacts'],
        'Interpretation uses the findings to evaluate improvements. Exploring waste heat recovery acts on the drying result. Recording electricity builds the inventory, while converting emissions into impact measures belongs to impact assessment.',
        'F040 [ub54] Life Cycle Assessment, step 4',
    ),
]
