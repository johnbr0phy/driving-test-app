"""CII LM1 practice. Reinsurance."""

Q = [
    # Form 1
    (
        "An insurer transfers part of its own accepted book to a reinsurer. What is its role in that contract?",
        "Ceding company",
        ["Retrocessionaire", "Placing intermediary", "Original policyholder"],
        "The direct insurer becomes the cedant, also called the reinsured. The reinsurer receives the transferred portion and owes its obligation to that company.",
        "F099 HMRC GIM8010, parties, GIM1160",
    ),
    ("An insurer arranges ordinary facultative reinsurance on individual warehouses. Who can decide whether to proceed on a particular risk?",
     "Both cedant and reinsurer",
     ["The cedant alone", "The reinsurer alone", "Neither cedant nor reinsurer"],
     "Both sides have discretion on each risk in an ordinary facultative placement. A facultative obligatory treaty binds one of the parties.",
     "F104 HMRC GIM8020, facultative cover"),
    (
        "A 40% quota share applies within limits. How much of a £35,000 premium and £80,000 claim falls to the reinsurer before commission?",
        "£14,000 premium and £32,000 claim",
        ["£21,000 premium and £48,000 claim", "£14,000 premium and £48,000 claim", "£21,000 premium and £32,000 claim"],
        "The treaty cedes the same fraction of premium and loss. Multiplying both by 40% gives £14,000 and £32,000. The remaining 60% stays with the cedant.",
        "F108 HMRC GIM8030 and GIM8040, quota share",
    ),
    # Form 2
    (
        "North reinsures direct insurers. East accepts part of North's assumed portfolio. What is East in this transaction?",
        "Retrocessionaire",
        ["Retrocedant", "Original cedant", "Primary insurer"],
        "North is passing on risk it has already accepted as reinsurance. North is the retrocedant and East, the party taking this further transfer, is the retrocessionaire.",
        "F100 HMRC GIM99999, Retrocession and Retrocessionaire, GIM8010",
    ),
    (
        "A treaty binds both firms for all eligible new risks. No eligible policies are written. What happens?",
        "The treaty operates with no cessions",
        ["The reinsurer selects substitute risks", "The cedant must offer ineligible risks", "The treaty becomes facultative cover"],
        "An obligatory treaty commits both sides in advance for qualifying business. It does not guarantee that the cedant will acquire any such risks during the period.",
        "F105 HMRC GIM8020, treaty cover",
    ),
    (
        "A £300,000 layer attaches above £100,000 per risk. On a single covered loss of £460,000, how much remains outside that layer?",
        "£160,000",
        ["£100,000", "£360,000", "£60,000"],
        "The insurer keeps the first £100,000. The layer pays £300,000 and leaves a further £60,000 uncovered at the top, giving £160,000 outside the layer.",
        "F111 HMRC GIM8060 and GIM8070, excess of loss",
    ),
    # Form 3
    (
        "An insurer wants to write £12 million but keep only £4 million at risk. What can outward reinsurance achieve?",
        "More gross capacity for a given net line",
        ["More net retention for a given gross line", "A lower original policy limit for the client", "A transfer of the client's policy obligations"],
        "With suitable protection the insurer can accept the larger original risk and pass £8 million of exposure to a reinsurer. The direct insurer remains responsible to the policyholder.",
        "F101 HMRC GIM8010, purposes of reinsurance",
    ),
    ("Which allocation of rights can apply to a facultative obligatory treaty?",
     "The cedant chooses and the reinsurer must accept",
     ["The cedant chooses and the reinsurer can decline", "The cedant must offer and the reinsurer must accept", "Both parties decide after each loss"],
     "In one form the cedant may offer qualifying risks at its discretion and the reinsurer is bound to take them. In another form the cedant must offer them and the reinsurer may decline.",
     "F107 HMRC GIM8020, facultative obligatory arrangements"),
    (
        "One qualifying storm causes three £400,000 losses. What does a £1 million catastrophe layer excess of £500,000 pay?",
        "£700,000",
        ["£1,000,000", "£500,000", "£0"],
        "The storm is one occurrence, so combine the three losses to obtain £1.2 million. Subtract one £500,000 retention. Applying it to each property separately would incorrectly give nil.",
        "F112 HMRC GIM8060, catastrophe excess of loss",
    ),
    # Form 4
    (
        "A marine insurer reinsures the entire risk. Without a special clause, who owes the cargo owner the insurance payment?",
        "The original direct insurer alone",
        ["The reinsurer alone", "Both insurers in equal shares", "Either insurer at the owner's choice"],
        "The original policy and reinsurance are separate contracts. Even a full cession gives the cargo owner no direct right against the reinsurer under the marine default.",
        "F102 HMRC GIM8010, privity, Marine Insurance Act 1906 s 9",
    ),
    (
        "A three-line surplus treaty has a retained line of £250,000. How much of a £600,000 risk is ceded if the full line is retained?",
        "£350,000",
        ["£250,000", "£450,000", "£200,000"],
        "The insurer keeps £250,000 and cedes the £350,000 surplus. Three lines set maximum treaty capacity at £750,000, not a fixed three-quarter cession on every risk.",
        "F110 HMRC GIM8030, surplus reinsurance",
    ),
    (
        "Which treaty can protect an insurer when its annual portfolio loss ratio exceeds 85%?",
        "Aggregate stop loss cover",
        ["Catastrophe excess of loss", "Surplus share cover", "Per-risk excess of loss"],
        "Stop loss can respond to the aggregate results of a whole account over a period. Catastrophe cover groups losses from one event, while a per-risk layer applies separately to individual risks.",
        "F113 HMRC GIM8060 and GIM8090, stop loss",
    ),
]

CHECKS = [
    ((35000 * 40 // 100, 80000 * 40 // 100), (14000, 32000)),
    (460000 - min(300000, 460000 - 100000), 160000),
    (min(1000000, 3 * 400000 - 500000), 700000),
    (min(3 * 250000, 600000 - 250000), 350000),
]
