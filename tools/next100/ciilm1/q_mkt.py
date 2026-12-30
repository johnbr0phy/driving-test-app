"""CII LM1 practice. London Market structure."""

Q = [
    # Form 1
    (
        "Two corporate members support a Lloyd's syndicate. What describes their liability for its underwriting?",
        "Each bears its own participation share",
        ["Both guarantee the entire account", "Both share each claim equally", "Each guarantees the other's shortfall"],
        "Members provide underwriting capital and are severally liable. Their own participations determine their shares, which need not be equal.",
        "F114 HMRC LLM1080, LMG Glossary, Syndicates",
    ),
    (
        "An individual Name wants advice on spreading capital across Lloyd's syndicates. Who typically provides it?",
        "A members' agent",
        ["A managing agent", "A service company", "A wholesale broker"],
        "Members' agents advise Names about syndicate participation and the spread of their underwriting interests. Managing agents run the syndicates.",
        "F116 HMRC LLM1110, Members' agents",
    ),
    (
        "An insurer writes 15% but signs 12% of a fully placed risk. What does it owe on a £750,000 agreed claim?",
        "£90,000",
        ["£112,500", "£22,500", "£97,500"],
        "The signed line fixes the final participation in claims and premium. Applying 12% to £750,000 gives £90,000. The original written line would give £112,500.",
        "F126 LMG Glossary, Signed line and Signing down",
    ),
    (
        "Which body speaks for Lloyd's managing agents and members' agents in discussions with the Corporation?",
        "LMA",
        ["LIIBA", "IUA", "MGAA"],
        "The LMA represents Lloyd's managing agents and members' agents. The MGAA represents managing general agents, a different role involving authority delegated by insurers.",
        "F128 LMA Who We Are, LMG The London Insurance Market",
    ),
    (
        "A complex machinery claim requires overseas testing. How does the statutory implied payment term treat reasonable investigation time?",
        "It forms part of the period allowed",
        ["It begins after the payment period", "It pauses a fixed statutory deadline", "It counts only if the insured agrees"],
        "The statutory reasonable period includes time to investigate and assess the loss. Complexity and matters outside the insurer's control can affect how long is reasonable.",
        "F134 Insurance Act 2015 s 13A(1)-(3), Enterprise Act 2016 s 28",
    ),
    # Form 2
    (
        "Who normally employs a Lloyd's syndicate's professional underwriting staff?",
        "The managing agent",
        ["The members' agent", "The lead corporate member", "The Corporation of Lloyd's"],
        "A managing agent runs the syndicate and employs the underwriters who select its risks. Members supply the capital behind that business.",
        "F115 HMRC LLM1090, LMG Glossary, Managing agent",
    ),
    (
        "Policyholders collectively own an insurer and participate in its surplus. What form has it taken?",
        "Mutual insurance society",
        ["Proprietary insurer", "Group-owned captive", "Underwriting syndicate"],
        "A mutual belongs to its policyholders, who can share in the surplus. A proprietary insurer is owned by shareholders in their capacity as investors.",
        "F117 LMG Glossary, Insurance company, HMRC GIM99999, Mutual company",
    ),
    (
        "Participating insurers set up their own facility and appoint a lead. Which London placing method does this describe?",
        "An underwriting consortium",
        ["A broker-led line slip", "A full authority binder", "A facultative placement"],
        "Participating insurers form a consortium. A line slip can also delegate underwriting to a leader, but the broker sets it up.",
        "F124 LMG Glossary, Consortium and Line slip",
    ),
    (
        "An overseas reinsurer opens a London wholesale office outside Lloyd's. Which trade body speaks for that company market?",
        "International Underwriting Association",
        ["Lloyd's Market Association", "Association of British Insurers", "Managing General Agents' Association"],
        "The IUA represents international and wholesale insurance and reinsurance companies operating in London outside Lloyd's. The ABI has a broader UK insurance and savings remit.",
        "F129 LMG Glossary, International Underwriting Association, LMG market overview",
    ),
    (
        "An insurer has reasonable grounds to dispute part of a claim. What is the effect of withholding that sum alone?",
        "It need not breach the payment term",
        ["It defers payment of the entire claim", "It waives the coverage defence", "It triggers automatic damages"],
        "Non-payment of a reasonably disputed amount alone need not breach the timing term. The insurer's handling of the dispute still matters and the protection concerns the disputed portion.",
        "F135 Insurance Act 2015 s 13A(4)",
    ),
    # Form 3
    (
        "A retail intermediary keeps its client but uses a London firm to place the risk. How is that second firm acting?",
        "As a wholesale broker",
        ["As a managing agent", "As a loss assessor", "As a retail broker"],
        "A retail intermediary can pass placement instructions to a wholesale broker with access to specialist underwriters. This leaves the retail firm dealing directly with its client.",
        "F119 LMG FAQ on placement, Glossary London broker, HMRC VATINS5230",
    ),
    ("A London broker wants to discuss unusual satellite exclusions with several underwriters before securing terms. Which route best suits this risk?",
     "Open market placement",
     ["Declaration under a line slip", "Issue under a fixed binder", "Automatic treaty cession"],
     "In an open market placement the broker can seek bespoke terms on an individual risk. A declaration under an existing facility depends on the facility's pre-agreed scope.",
     "F123 LMG FAQ, Open Market Business and Glossary, Open market"),
    (
        "A London coverholder checks the countries in which it can issue policies. Which document sets those limits?",
        "Binding authority agreement",
        ["Certificate of insurance", "Premium bordereau", "Client terms of business"],
        "The binder sets the scope of the insurer's delegation, including permitted risks and territories. A certificate evidences cover granted to an individual policyholder.",
        "F125 LMG Glossary, Binder and Binding authority agreement",
    ),
    (
        "Which trade body speaks for international insurance and reinsurance brokers operating in the Lloyd's market?",
        "LIIBA",
        ["IUA", "MGAA", "LMA"],
        "The London and International Insurance Brokers' Association represents those intermediaries. The IUA represents insurers and reinsurers in the company market, while the LMA represents Lloyd's agents.",
        "F130 LMG Glossary, LIIBA and LMG market overview",
    ),
    (
        "An insurer delegates settlement to an administrator. What can it provide specifically to finance authorised payments?",
        "A claims fund",
        ["A premium trust account", "A loss bordereau", "A solvency capital reserve"],
        "A claims fund makes money available to an authorised administrator or coverholder. A bordereau records the claims but does not supply money to settle them.",
        "F137 LMG Glossary, Third Party Administrator and Claims fund",
    ),
    # Form 4
    (
        "A German reinsurer writes business through its own branch in the City outside Lloyd's. Where does it trade?",
        "London company market",
        ["Lloyd's syndicate market", "Captive insurance sector", "Mutual protection club system"],
        "International insurers and reinsurers can trade in the London company market in their own right. They need not provide capital to a syndicate.",
        "F120 LMG Glossary, Company market, HMRC GIM1230 first paragraph",
    ),
    (
        "A Lloyd's syndicate keeps its number next year. Which description of the syndicate is correct?",
        "An annual venture without legal personality",
        ["A continuing company owned by the agent", "A permanent partnership of all past members", "An incorporated body with its own capital"],
        "The same number can recur in successive years of account. The syndicate is an annual venture of members who bear the underwriting liabilities.",
        "F121 HMRC LLM1080, syndicates and years of account",
    ),
    (
        "Why might London specialists seek aviation risks from several regions for the same portfolio?",
        "To spread infrequent high-cost exposures",
        ["To fix the value of each future claim", "To equalise premium rates between countries", "To align the expiry dates of all placements"],
        "A wider geographic pool can reduce concentration where individual losses are rare but large. Diversity does not require rating each region at the same price.",
        "F127 LMG FAQ, London specialisation",
    ),
    (
        "A firm underwrites on behalf of insurers through binding authorities. Which trade body focuses on firms operating in this capacity?",
        "Managing General Agents' Association",
        ["International Underwriting Association", "British Insurance Brokers' Association", "Lloyd's Market Association"],
        "The MGAA represents managing general agents exercising delegated powers. A Lloyd's managing agent runs a syndicate, a distinct role.",
        "F131 MGAA, Advocacy",
    ),
    (
        "A consultation spans UK general insurance and long-term savings. Which association speaks for both sectors together?",
        "ABI",
        ["BIBA", "LIIBA", "IUA"],
        "The Association of British Insurers speaks for the UK insurance and long-term savings industry. BIBA and LIIBA focus on the interests of brokers.",
        "F132 ABI, About us",
    ),
]

CHECKS = [
    (750000 * 12 // 100, 90000),
]
