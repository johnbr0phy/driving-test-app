# Fact sheet for ACCA Corporate and Business Law (LW), Global variant, syllabus year 2026-27.
# Every fact was read in a source listed in sources.md on 2026-12-15. Questions are written
# only from these facts. Company, insolvency and crime facts follow the UK statutes that
# ACCA uses for LW-GLO; each such fact names its Act.

T_SYS = "legal systems and international regulation"
T_TRI = "arbitration agreement and tribunal"
T_AWD = "arbitral proceedings and awards"
T_FRM = "CISG scope and formation"
T_SEL = "seller obligations and buyer remedies"
T_BUY = "buyer obligations and seller remedies"
T_RSK = "risk, damages and avoidance"
T_INC = "Incoterms"
T_CRT = "credit transfers"
T_BOE = "bills of exchange"
T_BOL = "bills of lading and letters of credit"
T_AGY = "agency"
T_PAR = "partnerships"
T_COF = "company types and formation"
T_CON = "constitution and names"
T_SHC = "share capital"
T_MNT = "capital maintenance and dividends"
T_CHG = "loan capital and charges"
T_DIR = "directors"
T_OFF = "secretary and auditor"
T_MTG = "meetings and resolutions"
T_LIQ = "liquidation"
T_ADM = "administration"
T_INS = "insider dealing and market abuse"
T_MLD = "money laundering"
T_BRB = "bribery and tax evasion offences"
T_FWT = "fraudulent and wrongful trading"

ML = "UNCITRAL Model Law on Arbitration"
CISG = "CISG"
CA = "Companies Act 2006"
IA = "Insolvency Act 1986"
PA = "Partnership Act 1890"

_ROWS = [
    # ---------- LEG: legal systems, international regulation, arbitration ----------
    ("LEG", "rule", T_SYS, "In a civil law system the legislative code is the law, and a judge is not bound by the earlier decisions of other courts.", "Fundamentals of Business Law ch 1"),
    ("LEG", "role", T_SYS, "A common law trial is adversarial: the parties investigate the facts and argue the law, while in an inquisitorial civil law trial the judge investigates.", "Fundamentals of Business Law ch 1"),
    ("LEG", "sequence", T_SYS, "A treaty is first adopted when the states agree its final text, then ratified by each government, and binds only once it enters into force.", "Fundamentals of Business Law ch 6"),
    ("LEG", "definition", T_SYS, "Private international law identifies which nation's law governs a cross-border agreement between private parties; public international law governs relations among governments.", "Fundamentals of Business Law ch 6"),
    ("LEG", "role", T_SYS, "The World Trade Organization resolves trade disputes between member states and can authorise trade sanctions against a member that does not comply.", "Fundamentals of Business Law ch 6"),
    ("LEG", "rule", T_SYS, "The UNCITRAL Model Law on International Commercial Arbitration is a template designed to help states reform and modernise their own laws on arbitral procedure.", "UNCITRAL Model Law page"),
    ("LEG", "condition", T_TRI, "Under the UNCITRAL Model Law, an arbitration is international if the parties have their places of business in different states when they conclude the arbitration agreement.", ML + " art 1(3)"),
    ("LEG", "rule", T_TRI, "Under the UNCITRAL Model Law, a court may intervene in an arbitration only where the Model Law itself so provides.", ML + " art 5"),
    ("LEG", "condition", T_TRI, "Under the UNCITRAL Model Law, a court must refer the parties to arbitration if a party asks no later than when it submits its first statement on the substance of the dispute.", ML + " art 8"),
    ("LEG", "number", T_TRI, "Under the UNCITRAL Model Law, the tribunal has three arbitrators if the parties have not agreed the number.", ML + " art 10"),
    ("LEG", "sequence", T_TRI, "Under the UNCITRAL Model Law default for a three-member tribunal, each party appoints one arbitrator and those two appoint the third.", ML + " art 11"),
    ("LEG", "number", T_TRI, "Under the UNCITRAL Model Law, under the default for a three-member tribunal, if a party does not appoint its arbitrator within 30 days of receiving the other party's request, the court or other named authority appoints on request.", ML + " art 11"),
    ("LEG", "condition", T_TRI, "Under the UNCITRAL Model Law, a party may challenge an arbitrator it appointed itself only for reasons it learns of after the appointment.", ML + " art 12"),
    ("LEG", "number", T_TRI, "Under the UNCITRAL Model Law default, a party sends its written reasons for challenging an arbitrator to the tribunal within 15 days of learning of the tribunal's constitution or of the grounds.", ML + " art 13"),
    ("LEG", "rule", T_TRI, "Under the UNCITRAL Model Law, the tribunal may rule on its own jurisdiction, and a decision that the main contract is void does not by itself make the arbitration clause invalid.", ML + " art 16"),
    ("LEG", "condition", T_TRI, "Under the UNCITRAL Model Law, a plea that the tribunal lacks jurisdiction must be raised no later than the statement of defence, and a party that appointed an arbitrator may still raise it.", ML + " art 16"),
    ("LEG", "number", T_AWD, "Under the UNCITRAL Model Law, a preliminary order made without notice to the other party expires 20 days after it is issued and cannot be enforced by a court.", ML + " art 17C"),
    ("LEG", "rule", T_AWD, "Under the UNCITRAL Model Law default, arbitral proceedings begin on the date the respondent receives the request to refer the dispute to arbitration.", ML + " art 21"),
    ("LEG", "condition", T_AWD, "Under the UNCITRAL Model Law default, if the claimant fails to submit its statement of claim the tribunal ends the proceedings, but if the respondent fails to submit a defence the tribunal continues without treating that as an admission.", ML + " art 25"),
    ("LEG", "condition", T_AWD, "Under the UNCITRAL Model Law, the tribunal may decide ex aequo et bono (on what is fair) only if the parties have expressly authorised it.", ML + " art 28"),
    ("LEG", "rule", T_AWD, "Under the UNCITRAL Model Law default, a tribunal of more than one arbitrator decides by a majority of all its members.", ML + " art 29"),
    ("LEG", "rule", T_AWD, "Under the UNCITRAL Model Law, a settlement recorded by the tribunal as an award on agreed terms has the same status and effect as any other award on the merits.", ML + " art 30"),
    ("LEG", "rule", T_AWD, "Under the UNCITRAL Model Law, an award must be in writing, signed, dated and state the place of arbitration, and must give reasons unless the parties agreed otherwise or it is an award on agreed terms.", ML + " art 31"),
    ("LEG", "number", T_AWD, "Under the UNCITRAL Model Law default, a party may ask the tribunal to correct a clerical or computation error within 30 days of receiving the award.", ML + " art 33"),
    ("LEG", "number", T_AWD, "Under the UNCITRAL Model Law, an application to set aside an award must be made within three months of the date the applicant received the award.", ML + " art 34"),
    ("LEG", "rule", T_AWD, "Under the UNCITRAL Model Law, an application to the court to set the award aside is the only recourse against an arbitral award; there is no appeal on the merits.", ML + " art 34"),
    ("LEG", "condition", T_AWD, "Under the UNCITRAL Model Law, a court may refuse to enforce an award that has been set aside or suspended by a court of the country where it was made.", ML + " art 36"),

    # ---------- SAL: CISG and Incoterms ----------
    ("SAL", "condition", T_FRM, "The CISG applies to a sale of goods between parties whose places of business are in different states when both states are Contracting States; the parties' nationality is not considered.", CISG + " art 1"),
    ("SAL", "condition", T_FRM, "The CISG also applies when the rules of private international law lead to the law of a Contracting State, even if one party's state has not adopted it.", CISG + " art 1(1)(b)"),
    ("SAL", "rule", T_FRM, "The CISG does not apply to goods bought for personal, family or household use, to auction sales, or to sales of ships, aircraft, electricity or securities.", CISG + " art 2"),
    ("SAL", "condition", T_FRM, "Under the CISG, a contract to supply goods to be manufactured is a sale unless the buyer supplies a substantial part of the materials.", CISG + " art 3"),
    ("SAL", "rule", T_FRM, "The CISG governs only the formation of the contract and the rights and obligations of seller and buyer; it does not govern the validity of the contract or who owns the goods.", CISG + " art 4"),
    ("SAL", "rule", T_FRM, "The parties may exclude the CISG entirely or vary the effect of most of its provisions.", CISG + " art 6"),
    ("SAL", "rule", T_FRM, "Under the CISG, a contract of sale need not be in writing and may be proved by any means, including witnesses.", CISG + " art 11"),
    ("SAL", "condition", T_FRM, "Under the CISG, a proposal is an offer only if it is sufficiently definite: it indicates the goods and fixes, or provides for fixing, the quantity and the price.", CISG + " art 14"),
    ("SAL", "rule", T_FRM, "Under the CISG, an offer, even an irrevocable one, may be withdrawn if the withdrawal reaches the offeree before or at the same time as the offer.", CISG + " art 15"),
    ("SAL", "condition", T_FRM, "Under the CISG, an offer may be revoked if the revocation reaches the offeree before the offeree has dispatched an acceptance.", CISG + " art 16(1)"),
    ("SAL", "condition", T_FRM, "Under the CISG, an offer cannot be revoked if it states a fixed time for acceptance or the offeree has reasonably relied on it being irrevocable and acted on it.", CISG + " art 16(2)"),
    ("SAL", "rule", T_FRM, "Under the CISG, an acceptance takes effect when the indication of assent reaches the offeror, not when it is sent, and silence alone is not acceptance.", CISG + " art 18"),
    ("SAL", "condition", T_FRM, "Under the CISG, a reply that changes the price, payment, quality, quantity, delivery, liability or dispute settlement terms is a rejection and a counter-offer.", CISG + " art 19"),
    ("SAL", "condition", T_FRM, "Under the CISG, a reply with additions that do not materially alter the offer is an acceptance unless the offeror objects without undue delay.", CISG + " art 19(2)"),
    ("SAL", "condition", T_FRM, "Under the CISG, a late acceptance is still effective if the offeror tells the offeree so without delay; where a letter shows it was sent in time and only a delay in transmission made it late, it is effective unless the offeror objects without delay.", CISG + " art 21"),
    ("SAL", "definition", T_RSK, "Under the CISG, a breach is fundamental if it substantially deprives the other party of what it was entitled to expect under the contract, unless that result was not foreseeable.", CISG + " art 25"),
    ("SAL", "rule", T_RSK, "Under the CISG, a declaration that the contract is avoided is effective only if it is made by notice to the other party.", CISG + " art 26"),
    ("SAL", "rule", T_FRM, "Under the CISG, a contract may be modified or ended by the mere agreement of the parties.", CISG + " art 29"),
    ("SAL", "rule", T_SEL, "Under the CISG, if the contract involves carriage and fixes no place of delivery, the seller delivers by handing the goods to the first carrier.", CISG + " art 31"),
    ("SAL", "rule", T_SEL, "Under the CISG, unless agreed otherwise, goods conform only if they are fit for their ordinary purposes and for any particular purpose made known to the seller when the contract was made.", CISG + " art 35"),
    ("SAL", "condition", T_SEL, "Under the CISG, the seller is liable for a lack of conformity that exists when risk passes to the buyer, even if it becomes apparent only later.", CISG + " art 36"),
    ("SAL", "number", T_SEL, "Under the CISG, the buyer loses the right to rely on a lack of conformity if it gives no notice within two years of the goods being handed over, unless a contractual guarantee period says otherwise.", CISG + " art 39"),
    ("SAL", "condition", T_SEL, "Under the CISG, a seller that knew of the defect and did not disclose it cannot rely on the buyer's late examination or late notice.", CISG + " art 40"),
    ("SAL", "condition", T_SEL, "Under the CISG, the buyer may require substitute goods only if the lack of conformity is a fundamental breach.", CISG + " art 46"),
    ("SAL", "rule", T_SEL, "Under the CISG, a buyer that fixes an additional period for the seller to perform cannot use any remedy for breach during that period, but keeps its right to damages for delay.", CISG + " art 47"),
    ("SAL", "condition", T_SEL, "Under the CISG, a buyer may avoid the contract for non-delivery that is not a fundamental breach only if the seller does not deliver within the additional period the buyer fixed.", CISG + " art 49"),
    ("SAL", "rule", T_SEL, "Under the CISG, the buyer may reduce the price in proportion to the lower value of non-conforming goods, whether or not the price has already been paid.", CISG + " art 50"),
    ("SAL", "rule", T_SEL, "Under the CISG, a buyer that takes delivery of a quantity greater than the contract provides must pay for the excess at the contract rate.", CISG + " art 52"),
    ("SAL", "rule", T_BUY, "Under the CISG, if a valid contract does not fix the price, the price is the one generally charged for such goods when the contract was concluded.", CISG + " art 55"),
    ("SAL", "rule", T_BUY, "Under the CISG, if no other place of payment is agreed and payment is not to be made against the handing over of the goods or of documents, the buyer pays at the seller's place of business.", CISG + " art 57"),
    ("SAL", "condition", T_BUY, "Under the CISG, the buyer is not bound to pay the price until it has had an opportunity to examine the goods, unless the agreed delivery or payment procedure is inconsistent with that.", CISG + " art 58"),
    ("SAL", "rule", T_BUY, "Under the CISG, the buyer must pay the price on the due date without any request or formality from the seller.", CISG + " art 59"),
    ("SAL", "condition", T_BUY, "Under the CISG, a seller may avoid the contract if the buyer does not pay or take delivery within the additional period the seller fixed.", CISG + " art 64"),
    ("SAL", "rule", T_BUY, "Under the CISG, if the buyer fails to supply a specification of the goods it was to provide, the seller may make the specification itself and must tell the buyer and allow a reasonable time for a different one.", CISG + " art 65"),
    ("SAL", "rule", T_RSK, "Under the CISG, when the contract involves carriage and names no place for handing over, risk passes to the buyer when the goods are handed to the first carrier.", CISG + " art 67"),
    ("SAL", "rule", T_RSK, "Under the CISG, risk in goods sold while in transit generally passes to the buyer when the contract is concluded.", CISG + " art 68"),
    ("SAL", "rule", T_RSK, "Under the CISG, loss of or damage to the goods after risk has passed does not release the buyer from paying the price, unless it is due to an act or omission of the seller.", CISG + " art 66"),
    ("SAL", "condition", T_RSK, "Under the CISG, a party may suspend performance if, after the contract is made, it becomes apparent the other party will not perform a substantial part of its obligations; it must give notice at once and continue if adequate assurance is given.", CISG + " art 71"),
    ("SAL", "condition", T_RSK, "Under the CISG, a fundamental breach in respect of one instalment allows the other party to avoid the contract for that instalment; it may avoid for future instalments only with good grounds to expect a fundamental breach of them, and a buyer may also avoid for other deliveries only where they are interdependent.", CISG + " art 73"),
    ("SAL", "rule", T_RSK, "Under the CISG, damages equal the loss caused by the breach, including loss of profit, but cannot exceed the loss the party in breach foresaw or ought to have foreseen when the contract was made.", CISG + " art 74"),
    ("SAL", "rule", T_RSK, "Under the CISG, a party that fails to take reasonable steps to mitigate its loss has its damages reduced by the amount that should have been mitigated.", CISG + " art 77"),
    ("SAL", "condition", T_RSK, "Under the CISG, an impediment beyond a party's control protects it only from a claim for damages; the other party keeps its other rights.", CISG + " art 79"),
    ("SAL", "rule", T_RSK, "Under the CISG, avoidance releases both parties from their obligations, but a clause for the settlement of disputes survives.", CISG + " art 81"),
    ("SAL", "condition", T_RSK, "Under the CISG, a buyer generally loses the right to avoid the contract if it cannot return the goods substantially in the condition in which it received them.", CISG + " art 82"),
    ("SAL", "rule", T_RSK, "Under the CISG, a seller that must refund the price must also pay interest on it from the date the price was paid.", CISG + " art 84"),
    ("SAL", "number", T_INC, "Incoterms 2020 has eleven rules: seven for any mode of transport and four (FAS, FOB, CFR and CIF) for sea and inland waterway transport only.", "ACCA article Incoterms; ICC Q and A"),
    ("SAL", "rule", T_INC, "Incoterms rules do not deal with the transfer of ownership of the goods, the payment of the price or the remedies for breach of the sale contract.", "ICC Incoterms 2020 Q and A"),
    ("SAL", "rule", T_INC, "Under the Incoterms 2020 rules CPT and CIP, the seller delivers when it hands the goods to the first carrier, although it pays for carriage to the named destination.", "ICC Incoterms 2020 Q and A"),
    ("SAL", "rule", T_INC, "Under the Incoterms 2020 rules CFR and CIF, the seller delivers when the goods are placed on board the vessel at the port of loading.", "ICC Incoterms 2020 Q and A"),
    ("SAL", "condition", T_INC, "Under Incoterms 2020, the seller unloads the goods at the destination under DPU but not under DAP.", "ACCA article Incoterms"),
    ("SAL", "role", T_INC, "Under Incoterms 2020, the buyer contracts for carriage under the F rules (FCA, FAS, FOB) and the seller does so under the C and D rules.", "ICC Incoterms 2020 Q and A"),
    ("SAL", "rule", T_INC, "Incoterms rules become part of a sale contract only when the contract incorporates them, by naming the rule, the place and the edition, as in CIF Shanghai Incoterms 2020.", "ICC Incoterms 2020 Q and A"),

    # ---------- PAY: transport documents and payment ----------
    ("PAY", "condition", T_CRT, "The UNCITRAL Model Law on International Credit Transfers applies when a sending bank and its receiving bank are in different states, and branches of one bank in different states count as separate banks.", "ML Credit Transfers art 1"),
    ("PAY", "role", T_CRT, "In a credit transfer under the UNCITRAL Model Law, the originator issues the first payment order and an intermediary bank is any receiving bank other than the originator's bank and the beneficiary's bank.", "ML Credit Transfers art 2"),
    ("PAY", "condition", T_CRT, "Under the UNCITRAL Model Law on International Credit Transfers, a purported sender is bound by an unauthorised payment order if the agreed authentication was commercially reasonable and the receiving bank complied with it.", "ML Credit Transfers art 5"),
    ("PAY", "number", T_CRT, "Under the UNCITRAL Model Law on International Credit Transfers, a receiving bank must execute a payment order on the banking day it is received or, if not, on the next banking day.", "ML Credit Transfers art 11"),
    ("PAY", "rule", T_CRT, "Under the UNCITRAL Model Law on International Credit Transfers, if the transfer is not completed the originator's bank must refund the originator's payment with interest.", "ML Credit Transfers art 14"),
    ("PAY", "rule", T_CRT, "Under the UNCITRAL Model Law on International Credit Transfers, a receiving bank that delays a completed transfer is liable to the beneficiary only for interest on the amount for the period of delay.", "ML Credit Transfers art 17"),
    ("PAY", "rule", T_CRT, "Under the UNCITRAL Model Law on International Credit Transfers, a credit transfer is completed when the beneficiary's bank accepts the payment order for the benefit of the beneficiary.", "ML Credit Transfers art 19"),
    ("PAY", "rule", T_CRT, "Under the UNCITRAL Model Law on International Credit Transfers, the death or insolvency of the sender does not by itself revoke a payment order.", "ML Credit Transfers art 12"),
    ("PAY", "condition", T_BOE, "The UN Convention on International Bills of Exchange applies only to a bill that carries the heading 'International bill of exchange (UNCITRAL Convention)' and the same words in its text; cheques are excluded.", "UN Bills Convention art 1"),
    ("PAY", "condition", T_BOE, "Under the UN Convention on International Bills of Exchange, a bill is international if it shows at least two of five listed places and those two are in different states.", "UN Bills Convention art 2"),
    ("PAY", "definition", T_BOE, "Under the UN Convention on International Bills of Exchange, a bill contains an unconditional order by the drawer to the drawee to pay, while a promissory note contains an unconditional promise by the maker to pay.", "UN Bills Convention art 3"),
    ("PAY", "rule", T_BOE, "Under the UN Convention on International Bills of Exchange, if the sum in words differs from the sum in figures, the sum in words is the amount payable.", "UN Bills Convention art 8"),
    ("PAY", "rule", T_BOE, "Under the UN Convention on International Bills of Exchange, an instrument that states no time for payment is payable on demand.", "UN Bills Convention art 9"),
    ("PAY", "rule", T_BOE, "Under the UN Convention on International Bills of Exchange, an instrument is transferred by endorsement and delivery, or by delivery alone if the last endorsement is in blank.", "UN Bills Convention art 13"),
    ("PAY", "role", T_BOE, "Under the UN Convention on International Bills of Exchange, the drawee is not liable on a bill until it accepts it, and the maker of a note cannot exclude its own liability.", "UN Bills Convention arts 39-40"),
    ("PAY", "number", T_BOE, "Under the UN Convention on International Bills of Exchange, an instrument payable on demand must be presented for payment within one year of its date.", "UN Bills Convention art 55"),
    ("PAY", "number", T_BOE, "Under the UN Convention on International Bills of Exchange, protest for dishonour must be made on the day of dishonour or within the four business days that follow.", "UN Bills Convention art 61"),
    ("PAY", "condition", T_BOE, "Under the UN Convention on International Bills of Exchange, failure to present or protest an instrument releases the drawer and the endorsers but not the acceptor or the maker.", "UN Bills Convention arts 57, 63"),
    ("PAY", "rule", T_BOL, "Under the Hague-Visby Rules, a bill of lading issued on the shipper's demand shows the leading marks, the number of packages or the quantity or weight, and the apparent order and condition of the goods.", "Hague-Visby Rules art III r 3"),
    ("PAY", "condition", T_BOL, "Under the Hague-Visby Rules, a bill of lading is prima facie evidence that the carrier received the goods as described, and becomes conclusive once transferred to a third party acting in good faith.", "Hague-Visby Rules art III r 4"),
    ("PAY", "number", T_BOL, "Under the Hague-Visby Rules, the carrier is discharged from liability for loss or damage unless suit is brought within one year of delivery.", "Hague-Visby Rules art III r 6"),
    ("PAY", "definition", T_BOL, "Under the UK Carriage of Goods by Sea Act 1992, a sea waybill is a receipt that names the person to whom the carrier must deliver and is not a bill of lading, because it cannot be transferred by endorsement.", "COGSA 1992 s 1"),
    ("PAY", "rule", T_BOL, "Under the UK Carriage of Goods by Sea Act 1992, the lawful holder of a bill of lading has the rights of suit under the contract of carriage as if it had been a party to it.", "COGSA 1992 s 2"),
    ("PAY", "rule", T_BOL, "In a letter of credit, the bank deals only in the stipulated documents and does not inspect the goods themselves.", "OCC Trade Finance handbook"),
    ("PAY", "role", T_BOL, "In a letter of credit, a confirming bank is directly obliged to the exporter as if it were the issuing bank, while an advising bank only authenticates and forwards the credit and makes no payment commitment.", "OCC Trade Finance handbook"),
    ("PAY", "condition", T_BOL, "The ICC's Uniform Customs and Practice for Documentary Credits does not have the force of law and binds the parties only when the credit states that it is subject to it.", "OCC Trade Finance handbook"),
    ("PAY", "rule", T_BOL, "A standby letter of credit pays only if the bank's client fails to perform its obligation, and is not used to finance the purchase or shipment of goods.", "OCC Trade Finance handbook"),

    # ---------- ORG: agency, partnerships, companies, formation ----------
    ("ORG", "condition", T_AGY, "Apparent authority arises from the principal's own words or conduct that lead a third party reasonably to believe the agent has authority, such as failing to tell customers that the agent's authority has ended.", "Fundamentals of Business Law ch 15"),
    ("ORG", "rule", T_AGY, "A principal that ratifies an unauthorised contract must adopt the whole contract and cannot ratify only part of it.", "Fundamentals of Business Law ch 15"),
    ("ORG", "condition", T_AGY, "An agent who contracts for a disclosed principal within its authority is not personally liable on the contract, but an agent who contracts with neither actual nor apparent authority is personally liable unless the principal ratifies.", "Fundamentals of Business Law ch 15"),
    ("ORG", "rule", T_AGY, "Where an agent acts with actual authority for an undisclosed principal, the third party may recover from either the agent or the principal.", "Fundamentals of Business Law ch 15"),
    ("ORG", "rule", T_AGY, "The death of the principal or the agent ends the agency automatically, even if the other party does not know of it.", "eCampusOntario business law, agency"),
    ("ORG", "condition", T_AGY, "Under the UK Partnership Act 1890, a partner's act in the usual course of the firm's business binds the firm unless the partner has no authority and the third party knows this or does not believe the person is a partner.", PA + " s 5"),
    ("ORG", "condition", T_AGY, "Under the UK Companies Act 2006, for a person dealing with a company in good faith the directors' power to bind the company is free of any limit in its constitution, and that person need not check for limits.", CA + " s 40"),
    ("ORG", "rule", T_AGY, "Under the UK Companies Act 2006, a person is not in bad faith merely because they know an act is beyond the directors' powers under the company's constitution.", CA + " s 40"),
    ("ORG", "definition", T_PAR, "Under the UK Partnership Act 1890, a partnership is the relation between persons carrying on a business in common with a view of profit.", PA + " s 1"),
    ("ORG", "condition", T_PAR, "Under the UK Partnership Act 1890, sharing gross returns does not by itself create a partnership, while receiving a share of profits is prima facie evidence of one.", PA + " s 2"),
    ("ORG", "condition", T_PAR, "Under the UK Partnership Act 1890, a new partner is not liable for the firm's debts incurred before joining, and a retiring partner stays liable for debts incurred before retirement.", PA + " s 17"),
    ("ORG", "condition", T_PAR, "Under the UK Partnership Act 1890, a person who allows themselves to be represented as a partner is liable to anyone who gave the firm credit relying on that representation.", PA + " s 14"),
    ("ORG", "rule", T_PAR, "Under the UK Partnership Act 1890 default rules, partners share capital and profits equally, whatever each contributed.", PA + " s 24(1)"),
    ("ORG", "number", T_PAR, "Under the UK Partnership Act 1890 default rules, a partner who advances money beyond the agreed capital earns interest at 5% a year, but no partner earns interest on capital or pay for working in the business.", PA + " s 24"),
    ("ORG", "condition", T_PAR, "Under the UK Partnership Act 1890 default rules, ordinary matters are decided by a majority of partners, but admitting a new partner or changing the nature of the business needs the consent of all.", PA + " s 24"),
    ("ORG", "condition", T_PAR, "Under the UK Partnership Act 1890, a majority of partners cannot expel a partner unless the partners have expressly agreed such a power.", PA + " s 25"),
    ("ORG", "rule", T_PAR, "Under the UK Partnership Act 1890, a partner who runs a competing business without the other partners' consent must pay over to the firm all profits made in it.", PA + " s 30"),
    ("ORG", "condition", T_PAR, "Under the UK Partnership Act 1890, subject to any agreement, the death or bankruptcy of any partner dissolves the partnership.", PA + " s 33"),
    ("ORG", "condition", T_PAR, "Under the UK Partnership Act 1890, a notice in the Gazette is enough notice of a partner's retirement for people who had not dealt with the firm before, but existing customers need actual notice.", PA + " s 36"),
    ("ORG", "sequence", T_PAR, "Under the UK Partnership Act 1890, on dissolution the firm's assets pay outside creditors first, then partners' advances, then partners' capital, and the residue is divided in profit-sharing proportions.", PA + " s 44(b)"),
    ("ORG", "sequence", T_PAR, "Under the UK Partnership Act 1890, losses on dissolution are met first from profits, then from capital, and last by the partners individually in their profit-sharing proportions.", PA + " s 44(a)"),
    ("ORG", "condition", T_PAR, "Under the UK Limited Partnerships Act 1907, a limited partner who takes part in the management of the business becomes liable for the firm's debts incurred during that time as if a general partner.", "Limited Partnerships Act 1907 s 6"),
    ("ORG", "rule", T_PAR, "Under the UK Limited Partnerships Act 1907, a limited partnership must have at least one general partner liable for all the firm's debts, and a limited partner cannot bind the firm.", "Limited Partnerships Act 1907 ss 4, 6"),
    ("ORG", "rule", T_COF, "Under the UK Companies Act 2006, a single person may form any type of company by subscribing to a memorandum of association and meeting the registration requirements.", CA + " s 7; ACCA CA 2006 part 1"),
    ("ORG", "rule", T_COF, "Under the UK Companies Act 2006, a company limited by guarantee cannot be registered with a share capital.", "ACCA CA 2006 part 1 (s 5)"),
    ("ORG", "rule", T_COF, "Under the UK Companies Act 2006, the certificate of incorporation is conclusive evidence that the registration requirements have been met.", CA + " s 15"),
    ("ORG", "rule", T_COF, "Under the UK Companies Act 2006, on registration the subscribers become the members of the company and the persons named as proposed directors are deemed appointed.", CA + " s 16"),
    ("ORG", "condition", T_COF, "Under the UK Companies Act 2006, a contract made for a company before it is formed takes effect as one made with the person who acted for it, who is personally liable unless there is an agreement to the contrary.", CA + " s 51"),
    ("ORG", "rule", T_COF, "Under the UK Companies Act 2006, a private company must not offer its shares or debentures to the public.", CA + " s 755"),
    ("ORG", "condition", T_COF, "Under the UK Companies Act 2006, a company formed as a public company must not do business or borrow until the registrar has issued it a trading certificate.", CA + " s 761"),
    ("ORG", "number", T_COF, "Under the UK Companies Act 2006, a public company needs allotted share capital with a nominal value of at least GBP 50,000 to obtain a trading certificate.", CA + " ss 761, 763"),
    ("ORG", "condition", T_COF, "Under the UK Companies Act 2006, a contract made by a public company without a trading certificate is still valid, and the directors must indemnify the other party if the company does not meet its obligations within 21 days of being called on.", CA + " s 767"),
    ("ORG", "rule", T_CON, "Under the UK Companies Act 2006, a limited company that registers no articles is governed by the model articles, which also apply so far as its own articles do not exclude or modify them.", CA + " s 20"),
    ("ORG", "rule", T_CON, "Under the UK Companies Act 2006, a company alters its articles by special resolution.", CA + " s 21"),
    ("ORG", "condition", T_CON, "Under the UK Companies Act 2006, provision for entrenchment can be put in the articles only on formation or by an amendment agreed to by all the members.", CA + " s 22"),
    ("ORG", "condition", T_CON, "Under the UK Companies Act 2006, a member is not bound by a change to the articles that requires them to take more shares or increases their liability, unless they agree in writing.", CA + " s 25"),
    ("ORG", "number", T_CON, "Under the UK Companies Act 2006, a company must send a copy of its amended articles to the registrar within 15 days of the amendment taking effect.", CA + " s 26"),
    ("ORG", "rule", T_CON, "Under the UK Companies Act 2006, a company's objects are unrestricted unless its articles specifically restrict them.", CA + " s 31"),
    ("ORG", "rule", T_CON, "Under the UK Companies Act 2006, the constitution binds the company and its members as if each had covenanted to observe it.", CA + " s 33"),
    ("ORG", "number", T_CON, "Under the UK Companies Act 2006, the Secretary of State may direct a company to change a name that is too like an existing registered name within twelve months of its registration.", CA + " ss 67-68"),
    ("ORG", "rule", T_CON, "Under the UK Companies Act 2006, a company may choose to change its name by special resolution or by any other means provided for in its articles; the Act lists other routes, such as a court order, that are not the company's own choice.", CA + " s 77"),
    ("ORG", "rule", T_CON, "Under the UK Companies Act 2006, a change of company name takes effect from the date the new certificate of incorporation is issued and does not affect the company's rights, obligations or legal proceedings.", CA + " s 81"),

    # ---------- CAP: capital and financing ----------
    ("CAP", "condition", T_SHC, "Under the UK Companies Act 2006, the directors of a private company with only one class of shares may allot shares of that class without members' authority, unless the articles prohibit it.", CA + " s 550"),
    ("CAP", "number", T_SHC, "Under the UK Companies Act 2006, an authority for directors to allot shares must state the maximum amount of shares and an expiry date no more than five years away.", CA + " s 551"),
    ("CAP", "number", T_SHC, "Under the UK Companies Act 2006, a company must deliver a return of allotment to the registrar within one month of allotting shares.", CA + " s 555"),
    ("CAP", "rule", T_SHC, "Under the UK Companies Act 2006, a company allotting ordinary shares for cash must first offer them to its existing ordinary shareholders in proportion to their holdings.", CA + " s 561"),
    ("CAP", "number", T_SHC, "Under the UK Companies Act 2006, a pre-emption offer to existing shareholders must stay open for at least 14 days.", CA + " s 562"),
    ("CAP", "condition", T_SHC, "Under the UK Companies Act 2006, statutory pre-emption rights do not apply to bonus shares, to shares allotted for non-cash consideration or to an employees' share scheme.", CA + " ss 564-566"),
    ("CAP", "rule", T_SHC, "Under the UK Companies Act 2006, shares must not be allotted at a discount to nominal value, and the allottee must pay the company the amount of the discount with interest.", CA + " s 580"),
    ("CAP", "rule", T_SHC, "Under the UK Companies Act 2006, a public company must not accept an undertaking to do work or perform services as payment for its shares.", CA + " s 585"),
    ("CAP", "number", T_SHC, "Under the UK Companies Act 2006, a public company must not allot a share unless at least one quarter of its nominal value and the whole of any premium are paid up.", CA + " s 586"),
    ("CAP", "number", T_SHC, "Under the UK Companies Act 2006, a public company must not allot shares for a non-cash undertaking that may be performed more than five years after the allotment.", CA + " s 587"),
    ("CAP", "rule", T_SHC, "Under the UK Companies Act 2006, the share premium account may be used to pay up bonus shares and to write off the expenses of, and commission on, the issue of the shares that created the premium.", CA + " s 610"),
    ("CAP", "condition", T_SHC, "Under the UK Companies Act 2006, where the articles give no procedure, class rights are varied by written consent of holders of 75% in nominal value of that class or by a special resolution at a separate class meeting.", CA + " s 630"),
    ("CAP", "number", T_SHC, "Under the UK Companies Act 2006, holders of at least 15% of a class who did not consent to a variation of class rights may apply to the court within 21 days to have it cancelled.", CA + " s 633"),
    ("CAP", "rule", T_SHC, "Under the UK Companies Act 2006, a company cannot vote or receive a dividend on shares it holds as treasury shares.", CA + " s 726"),
    ("CAP", "condition", T_SHC, "Under the UK Companies Act 2006, shares are treasury shares only if the company bought them out of distributable profits, and it may sell them for cash, transfer them to an employees' share scheme or cancel them.", CA + " ss 724-729"),
    ("CAP", "condition", T_MNT, "Under the UK Companies Act 2006, a company may issue redeemable shares only if it also has issued shares that are not redeemable.", CA + " s 684"),
    ("CAP", "rule", T_MNT, "Under the UK Companies Act 2006, a private limited company may reduce its share capital by special resolution supported by a solvency statement, while a public company needs a special resolution confirmed by the court.", CA + " s 641"),
    ("CAP", "number", T_MNT, "Under the UK Companies Act 2006, the directors' solvency statement for a reduction of capital must be made no more than 15 days before the special resolution is passed.", CA + " s 642"),
    ("CAP", "condition", T_MNT, "Under the UK Companies Act 2006, every director must be named in the solvency statement and form the opinion that the company can pay its debts as they fall due during the following year.", CA + " s 643"),
    ("CAP", "condition", T_MNT, "Under the UK Companies Act 2006, if a reduction of capital takes a public company below the authorised minimum, the registrar registers it only if the court so directs or the company first re-registers as private.", CA + " s 650"),
    ("CAP", "condition", T_MNT, "Under the UK Companies Act 2006, the ban on giving financial assistance for the purchase of a company's own shares applies to public companies and their subsidiaries, not to a private company assisting the purchase of its own shares.", CA + " ss 678, 682"),
    ("CAP", "rule", T_MNT, "Under the UK Companies Act 2006, a public company must pay for a purchase of its own shares out of distributable profits or the proceeds of a fresh issue; only a private company may pay out of capital.", CA + " s 692"),
    ("CAP", "definition", T_MNT, "Under the UK Companies Act 2006, profits available for distribution are accumulated realised profits not already distributed or capitalised, less accumulated realised losses not already written off.", CA + " s 830"),
    ("CAP", "condition", T_MNT, "Under the UK Companies Act 2006, a public company may pay a dividend only if afterwards its net assets are not less than its called-up share capital plus undistributable reserves.", CA + " s 831"),
    ("CAP", "rule", T_MNT, "Under the UK Companies Act 2006, the share premium account, the capital redemption reserve and the excess of unrealised profits over unrealised losses are undistributable reserves.", CA + " s 831(4)"),
    ("CAP", "condition", T_MNT, "Under the UK Companies Act 2006, a member must repay an unlawful dividend only if they knew or had reasonable grounds to believe it was unlawful when they received it.", CA + " s 847"),
    ("CAP", "rule", T_MNT, "Under the UK Companies Act 2006, an issue of bonus shares is not a distribution.", CA + " s 829"),
    ("CAP", "number", T_CHG, "Under the UK Companies Act 2006, a charge created by a company must be delivered for registration within 21 days beginning with the day after it is created.", CA + " s 859A"),
    ("CAP", "role", T_CHG, "Under the UK Companies Act 2006, either the company or any person interested in the charge, such as the lender, may deliver it to the registrar for registration.", CA + " s 859A"),
    ("CAP", "condition", T_CHG, "Under the UK Companies Act 2006, a charge not registered in time is void against a liquidator, an administrator and any creditor, but the debt remains and becomes payable immediately.", CA + " s 859H"),
    ("CAP", "condition", T_CHG, "Under the UK Companies Act 2006, the court may extend the time to register a charge if the failure was accidental or is not likely to prejudice creditors or shareholders.", CA + " s 859F"),
    ("CAP", "rule", T_CHG, "Under the UK Companies Act 2006, the registrar's certificate of registration of a charge is conclusive evidence that the documents were delivered in time.", CA + " s 859I"),
    ("CAP", "rule", T_CHG, "Under the UK Insolvency Act 1986, preferential debts are paid out of assets subject to a floating charge ahead of the charge holder when the free assets are not enough to pay them.", IA + " s 175"),
    ("CAP", "rule", T_CHG, "Under the UK Insolvency Act 1986, part of the net property subject to a floating charge must be set aside for unsecured creditors before the floating charge holder is paid.", IA + " s 176A"),

    # ---------- MGT: directors, officers, meetings ----------
    ("MGT", "number", T_DIR, "Under the UK Companies Act 2006, a private company must have at least one director and a public company at least two.", CA + " s 154"),
    ("MGT", "number", T_DIR, "Under the UK Companies Act 2006, a person must be at least 16 years old to be appointed a director.", CA + " s 157"),
    ("MGT", "condition", T_DIR, "Under the UK Companies Act 2006, a public company may appoint two or more directors by a single resolution only if the meeting first agrees to that with no vote against.", CA + " s 160"),
    ("MGT", "rule", T_DIR, "Under the UK Companies Act 2006, the acts of a person acting as director are valid even if it is later found that the appointment was defective or the person was disqualified.", CA + " s 161"),
    ("MGT", "rule", T_DIR, "Under the UK Companies Act 2006, members may remove a director before the end of their term by ordinary resolution at a meeting, whatever any agreement between the company and the director says.", CA + " s 168"),
    ("MGT", "number", T_DIR, "Under the UK Companies Act 2006, a resolution to remove a director needs special notice, given to the company at least 28 days before the meeting.", CA + " ss 168, 312"),
    ("MGT", "rule", T_DIR, "Under the UK Companies Act 2006, a director facing a removal resolution may speak at the meeting, even if not a member, and may have written representations sent to the members.", CA + " s 169"),
    ("MGT", "rule", T_DIR, "Under the UK Companies Act 2006, removing a director by ordinary resolution does not take away the director's right to compensation or damages for the termination.", CA + " s 168(5)"),
    ("MGT", "role", T_DIR, "Under the UK Companies Act 2006, the general duties of directors are owed to the company itself.", CA + " s 170"),
    ("MGT", "rule", T_DIR, "Under the UK Companies Act 2006, a director must act to promote the success of the company for the benefit of its members as a whole, having regard to matters such as employees, suppliers, the community and the long term.", CA + " s 172"),
    ("MGT", "rule", T_DIR, "Under the UK Companies Act 2006, a director's care, skill and diligence is judged by what is reasonably expected of a person doing that job and also by the director's own actual knowledge, skill and experience.", CA + " s 174"),
    ("MGT", "condition", T_DIR, "Under the UK Companies Act 2006, the directors of a private company may authorise a colleague's conflict of interest unless the constitution prevents it, while in a public company the constitution must expressly allow them to.", CA + " s 175"),
    ("MGT", "condition", T_DIR, "Under the UK Companies Act 2006, a director with an interest in a proposed transaction with the company must declare it to the other directors before the company enters into it, unless they already know of it.", CA + " s 177"),
    ("MGT", "rule", T_DIR, "Under the UK Companies Act 2006, a former director remains bound by the duty to avoid conflicts over opportunities learned of while a director, and by the duty not to accept benefits from third parties.", CA + " s 170(2)"),
    ("MGT", "number", T_DIR, "Under the UK Companies Act 2006, a director's service contract with a guaranteed term of more than two years needs approval by a resolution of the members.", CA + " s 188"),
    ("MGT", "number", T_DIR, "Under the UK Companies Act 2006, members must approve a director's purchase from the company of a non-cash asset worth more than GBP 100,000, or more than 10% of the company's asset value and over GBP 5,000.", CA + " ss 190-191"),
    ("MGT", "condition", T_DIR, "Under the UK Companies Act 2006, every company needs members' approval to lend money to a director, but the approval rules for quasi-loans and credit transactions apply only to public companies and companies associated with them.", CA + " ss 197-201"),
    ("MGT", "number", T_DIR, "Under the UK Company Directors Disqualification Act 1986, the court must disqualify an unfit director of an insolvent company for at least 2 and at most 15 years.", "CDDA 1986 s 6"),
    ("MGT", "number", T_DIR, "Under the UK Company Directors Disqualification Act 1986, three or more defaults in filing with the registrar within five years can lead to disqualification for up to five years.", "CDDA 1986 s 3"),
    ("MGT", "rule", T_DIR, "Under the UK Company Directors Disqualification Act 1986, a disqualified person may not be a director or take part in the promotion, formation or management of a company without the court's leave.", "CDDA 1986 s 1"),
    ("MGT", "condition", T_OFF, "Under the UK Companies Act 2006, a public company must have a company secretary but a private company need not.", CA + " ss 270-271"),
    ("MGT", "condition", T_OFF, "Under the UK Companies Act 2006, the secretary of a public company must be qualified, for example as a member of a listed accountancy body, as a UK barrister or solicitor, or by having been secretary of a public company for three of the last five years.", CA + " s 273"),
    ("MGT", "rule", T_OFF, "Under the UK Companies Act 2006, something required to be done by both a director and the secretary cannot be done by one person acting in both capacities.", CA + " s 280"),
    ("MGT", "role", T_OFF, "Under the UK Companies Act 2006, the directors appoint a company's first auditor and fill a casual vacancy, and otherwise the members appoint the auditor by ordinary resolution.", CA + " ss 485, 489"),
    ("MGT", "condition", T_OFF, "Under the UK Companies Act 2006, the auditor of a private company is deemed re-appointed each year unless, for example, the directors appointed them or members with 5% of the voting rights give notice against it.", CA + " ss 487-488"),
    ("MGT", "rule", T_OFF, "Under the UK Companies Act 2006, the auditor of a public company holds office until the end of the next meeting at which accounts are laid, unless re-appointed.", CA + " s 491"),
    ("MGT", "rule", T_OFF, "Under the UK Companies Act 2006, members may remove an auditor at any time by ordinary resolution at a meeting with special notice, and not by written resolution.", CA + " ss 288, 510"),
    ("MGT", "number", T_OFF, "Under the UK Companies Act 2006, a resigning auditor may require the directors to call a general meeting to hear the reasons, and the directors must call it within 21 days.", CA + " s 518"),
    ("MGT", "number", T_MTG, "Under the UK Companies Act 2006, a special resolution needs a majority of not less than 75%, and an ordinary resolution a simple majority.", CA + " ss 282-283"),
    ("MGT", "condition", T_MTG, "Under the UK Companies Act 2006, only a private company can pass a written resolution, and it cannot use one to remove a director or an auditor before the end of their term.", CA + " s 288"),
    ("MGT", "number", T_MTG, "Under the UK Companies Act 2006, a proposed written resolution lapses if it is not passed within 28 days of circulation, unless the articles set another period.", CA + " s 297"),
    ("MGT", "number", T_MTG, "Under the UK Companies Act 2006, members holding at least 5% of the paid-up voting capital can require the directors to call a general meeting.", CA + " s 303"),
    ("MGT", "number", T_MTG, "Under the UK Companies Act 2006, directors required by members to call a general meeting must call it within 21 days, to be held not more than 28 days after the notice.", CA + " s 304"),
    ("MGT", "number", T_MTG, "Under the UK Companies Act 2006, a general meeting needs at least 14 days' notice, except a public company's annual general meeting, which needs at least 21 days.", CA + " s 307"),
    ("MGT", "number", T_MTG, "Under the UK Companies Act 2006, a general meeting of a private company may be held on short notice if a majority in number of the members, together holding at least 90% of the voting shares (or a higher figure up to 95% set by the articles), agree, and a public company's general meeting (other than its AGM) needs 95%.", CA + " s 307"),
    ("MGT", "number", T_MTG, "Under the UK Companies Act 2006, two qualifying persons are a quorum at a general meeting, or one if the company has only one member, subject to the articles.", CA + " s 318"),
    ("MGT", "number", T_MTG, "Under the UK Companies Act 2006, the articles cannot stop a poll being demanded by at least five members with the right to vote or by members holding 10% of the voting rights.", CA + " s 321"),
    ("MGT", "number", T_MTG, "Under the UK Companies Act 2006, a public company must hold its annual general meeting within six months of its accounting reference date; a private company that is not traded need not hold one.", CA + " s 336"),
    ("MGT", "number", T_MTG, "Under the UK Companies Act 2006, members of a public company with 5% of the voting rights, or 100 members holding shares with an average of GBP 100 paid up each, can require a resolution to be put on the AGM agenda.", CA + " s 338"),
    ("MGT", "number", T_MTG, "Under the UK Companies Act 2006, the articles cannot require a proxy appointment to be received more than 48 hours before the meeting.", CA + " s 327"),
    ("MGT", "condition", T_MTG, "Under the UK Companies Act 2006, a public company's annual general meeting may be held on short notice only if all the members entitled to attend and vote agree.", CA + " s 337"),

    # ---------- INS: insolvency ----------
    ("INS", "rule", T_LIQ, "Under the UK Insolvency Act 1986, a company normally begins a voluntary winding up by passing a special resolution, and the winding up starts when the resolution is passed.", IA + " ss 84, 86"),
    ("INS", "condition", T_LIQ, "Under the UK Insolvency Act 1986, a voluntary winding up is a members' voluntary winding up only if the directors have made a statutory declaration of solvency; otherwise it is a creditors' voluntary winding up.", IA + " s 90"),
    ("INS", "number", T_LIQ, "Under the UK Insolvency Act 1986, the declaration of solvency states that the company can pay its debts in full, with interest, within a stated period of not more than 12 months from the start of the winding up.", IA + " s 89"),
    ("INS", "number", T_LIQ, "Under the UK Insolvency Act 1986, the declaration of solvency must be made within the five weeks before the winding-up resolution and include a statement of the company's assets and liabilities.", IA + " s 89"),
    ("INS", "role", T_LIQ, "Under the UK Insolvency Act 1986, in a creditors' voluntary winding up the person nominated by the creditors becomes liquidator in preference to the company's nominee.", IA + " s 100"),
    ("INS", "rule", T_LIQ, "Under the UK Insolvency Act 1986, once a liquidator is appointed in a creditors' voluntary winding up, the directors' powers cease unless the liquidation committee or the creditors allow them to continue.", IA + " s 103"),
    ("INS", "rule", T_LIQ, "Under the UK Insolvency Act 1986, a compulsory winding up is treated as starting when the petition is presented, not when the court makes the order.", IA + " s 129"),
    ("INS", "condition", T_LIQ, "Under the UK Insolvency Act 1986, the court may wind up a company that is unable to pay its debts, that it is just and equitable to wind up, or that has not started business within a year of incorporation.", IA + " s 122"),
    ("INS", "number", T_LIQ, "Under the UK Insolvency Act 1986, a company is deemed unable to pay its debts if a creditor owed more than GBP 750 serves a written demand and the company does not pay within three weeks.", IA + " s 123"),
    ("INS", "condition", T_LIQ, "Under the UK Insolvency Act 1986, a company is also deemed unable to pay its debts if the value of its assets is less than its liabilities, counting contingent and prospective liabilities.", IA + " s 123(2)"),
    ("INS", "role", T_LIQ, "Under the UK Insolvency Act 1986, a winding-up petition may be presented by the company, its directors, a creditor or a contributory.", IA + " s 124"),
    ("INS", "rule", T_LIQ, "Under the UK Insolvency Act 1986, any disposition of the company's property made after the start of a compulsory winding up is void unless the court orders otherwise.", IA + " s 127"),
    ("INS", "rule", T_LIQ, "Under the UK Insolvency Act 1986, once a winding-up order is made no legal action may be started or continued against the company without the court's leave.", IA + " s 130"),
    ("INS", "sequence", T_LIQ, "Under the UK Insolvency Act 1986, the expenses of the winding up are paid before preferential debts, and ordinary preferential debts are paid before secondary preferential debts.", IA + " s 175"),
    ("INS", "sequence", T_ADM, "Under the UK Insolvency Act 1986, an administrator must first aim to rescue the company as a going concern, then to get a better result for creditors as a whole than a winding up, and only last to realise property to pay secured or preferential creditors.", IA + " Sch B1 para 3"),
    ("INS", "role", T_ADM, "Under the UK Insolvency Act 1986, an administrator can be appointed by the court, by the holder of a qualifying floating charge, or by the company or its directors.", IA + " Sch B1 paras 10-22"),
    ("INS", "condition", T_ADM, "Under the UK Insolvency Act 1986, on an application by the company or its directors the court may make an administration order only if the company is or is likely to become unable to pay its debts and the order is reasonably likely to achieve the purpose of administration; on a qualifying floating charge holder's application it need not find inability to pay.", IA + " Sch B1 para 11"),
    ("INS", "number", T_ADM, "Under the UK Insolvency Act 1986, a company or its directors must give at least five business days' written notice of their intention to appoint an administrator to any holder of a qualifying floating charge.", IA + " Sch B1 para 26"),
    ("INS", "rule", T_ADM, "Under the UK Insolvency Act 1986, while a company is in administration no resolution or order may be made to wind it up, and a creditor needs the administrator's consent or the court's permission to enforce security.", IA + " Sch B1 paras 42-43"),
    ("INS", "role", T_ADM, "Under the UK Insolvency Act 1986, an administrator is an officer of the court and must be a qualified insolvency practitioner.", IA + " Sch B1 paras 5-6"),

    # ---------- CRI: fraudulent and criminal behaviour ----------
    ("CRI", "rule", T_INS, "Under the UK Criminal Justice Act 1993, an insider commits an offence by dealing in price-affected securities, by encouraging another person to deal, or by disclosing the information other than in the proper performance of their job.", "CJA 1993 s 52"),
    ("CRI", "definition", T_INS, "Under the UK Criminal Justice Act 1993, inside information relates to particular securities or issuers, is specific or precise, has not been made public, and would be likely to have a significant effect on price if it were.", "CJA 1993 s 56"),
    ("CRI", "condition", T_INS, "Under the UK Criminal Justice Act 1993, a person who knowingly receives inside information from a director or employee of the issuer is an insider, as well as that director or employee.", "CJA 1993 s 57"),
    ("CRI", "condition", T_INS, "Under the UK Criminal Justice Act 1993, it is a defence to insider dealing that the person would have dealt in the same way even without the information.", "CJA 1993 s 53"),
    ("CRI", "rule", T_INS, "Under the UK Criminal Justice Act 1993, a contract is not void or unenforceable merely because it was made by insider dealing.", "CJA 1993 s 63"),
    ("CRI", "rule", T_INS, "Under the UK Financial Services Act 2012, it is an offence to make a statement known to be materially false or misleading, or to conceal material facts dishonestly, in order to induce someone to enter into an investment agreement.", "FS Act 2012 s 89"),
    ("CRI", "rule", T_INS, "Under the UK Financial Services Act 2012, it is an offence intentionally to create a false or misleading impression of the market in, or the price or value of, investments in order to induce another person to deal.", "FS Act 2012 s 90"),
    ("CRI", "rule", T_MLD, "Under the UK Proceeds of Crime Act 2002, the three principal money laundering offences are concealing criminal property, becoming concerned in an arrangement that helps another keep or use it, and acquiring, using or possessing it.", "POCA 2002 ss 327-329"),
    ("CRI", "condition", T_MLD, "Under the UK Proceeds of Crime Act 2002, a person working in the regulated sector commits an offence by not reporting as soon as practicable when they have reasonable grounds to suspect money laundering, even without actual suspicion.", "POCA 2002 s 330"),
    ("CRI", "role", T_MLD, "Under the UK Proceeds of Crime Act 2002, staff in the regulated sector report suspicions inside the firm to its nominated officer (the Act also allows disclosure to a person authorised by the National Crime Agency), who decides whether to report to the National Crime Agency.", "POCA 2002 ss 330-331; ACCA MLR article"),
    ("CRI", "condition", T_MLD, "Under the UK Proceeds of Crime Act 2002, it is a defence to acquiring, using or possessing criminal property that the person gave adequate consideration for it.", "POCA 2002 s 329"),
    ("CRI", "number", T_MLD, "Under the UK Money Laundering Regulations 2017, a firm must keep its customer due diligence records for five years.", "ACCA MLR 2017 article (reg 40)"),
    ("CRI", "condition", T_MLD, "Under the UK Money Laundering Regulations 2017, enhanced due diligence is required for politically exposed persons, clients in high-risk third countries, and complex or unusually large transactions with no apparent purpose.", "ACCA MLR 2017 article (reg 33)"),
    ("CRI", "rule", T_MLD, "Under the UK Money Laundering Regulations 2017, a firm that relies on a third party's customer due diligence remains liable for any failure in it.", "ACCA MLR 2017 article (reg 39)"),
    ("CRI", "rule", T_BRB, "The UK Bribery Act 2010 creates four offences: bribing another person, being bribed, bribing a foreign public official, and failure by a commercial organisation to prevent bribery.", "Bribery Act 2010 ss 1, 2, 6, 7"),
    ("CRI", "condition", T_BRB, "Under the UK Bribery Act 2010, a commercial organisation charged with failing to prevent bribery has a defence only if it proves it had adequate procedures in place to prevent it.", "Bribery Act 2010 s 7"),
    ("CRI", "condition", T_BRB, "Under the UK Bribery Act 2010, local custom or practice abroad is ignored when judging whether conduct was improper, unless the written law of that country permits or requires it.", "Bribery Act 2010 s 5"),
    ("CRI", "rule", T_BRB, "Under the UK Bribery Act 2010, a senior officer who consents to or connives in bribery by the company is personally guilty of the offence as well as the company.", "Bribery Act 2010 s 14"),
    ("CRI", "role", T_BRB, "Under the UK Criminal Finances Act 2017, only a relevant body, meaning a company or a partnership, can commit the offence of failing to prevent the facilitation of tax evasion.", "Criminal Finances Act 2017 s 44"),
    ("CRI", "condition", T_BRB, "Under the UK Criminal Finances Act 2017, a relevant body avoids liability for an associated person's facilitation of tax evasion if it proves it had reasonable prevention procedures, or that it was not reasonable to expect any.", "Criminal Finances Act 2017 s 45"),
    ("CRI", "role", T_FWT, "Under the UK Insolvency Act 1986, civil liability for fraudulent trading falls on any person knowingly party to carrying on the business with intent to defraud creditors, while wrongful trading applies only to directors and shadow directors.", IA + " ss 213-214"),
    ("CRI", "condition", T_FWT, "Under the UK Insolvency Act 1986, a director is liable for wrongful trading if they knew or ought to have concluded that there was no reasonable prospect of avoiding insolvent liquidation or administration.", IA + " s 214"),
    ("CRI", "condition", T_FWT, "Under the UK Insolvency Act 1986, a director escapes liability for wrongful trading only by showing they took every step they ought to have taken to minimise the potential loss to creditors.", IA + " s 214(3)"),
    ("CRI", "role", T_FWT, "Under the UK Insolvency Act 1986, the liquidator applies to the court for an order that a person contribute to the company's assets for fraudulent or wrongful trading.", IA + " ss 213-214"),
    ("CRI", "rule", T_FWT, "Under the UK Insolvency Act 1986, wrongful trading needs no proof of dishonesty or intent to defraud; the test is what a reasonably diligent director would have known and done.", IA + " s 214"),
]

# Cut by the fact gate on 2026-12-15 (outside the LW-GLO outcomes, common sense or a repeat).
# Ids stay positional, so cut rows keep their place and are skipped here.
# F141 cut by the source check on 2026-12-15: it rests on Companies Act 2006 s 22(2), and s 22 is
# only partly in force (s 22(2) is understood never to have been commenced).
CUT = {"F003", "F045", "F060", "F100", "F102", "F141", "F146", "F169", "F268"}

FACTS = []
TOPICS = {}
for i, (seg, typ, topic, text, tag) in enumerate(_ROWS, 1):
    fid = "F%03d" % i
    if fid in CUT:
        continue
    FACTS.append((fid, seg, typ, text, tag))
    TOPICS[fid] = topic
