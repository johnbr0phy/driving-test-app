"""Fact sheet for mpje (federal pharmacy law). Read 2026-12-22; see sources.md."""

FACTS = [
    ("F001", "PRA", "condition", "Under section 503A, a pharmacist may compound a drug before a patient-specific prescription arrives only in limited quantities, based on a history of valid prescriptions within an established pharmacist, patient and prescriber relationship.", "21 USC 353a(a)(2)"),
    ("F002", "PRA", "condition", "Under section 503A, a bulk drug substance with no USP or NF monograph may still be used if it is a component of an FDA-approved drug or is on the FDA list of permitted bulk substances.", "21 USC 353a(b)(1)(A)(i)"),
    ("F003", "PRA", "role", "Under section 503A, it is the prescriber who determines that a change for an identified patient makes a significant difference, so that the compounded drug is not treated as essentially a copy of a commercial product.", "21 USC 353a(b)(2)"),
    ("F004", "PRA", "number", "In a state with no FDA memorandum of understanding, a 503A pharmacy may send compounded drugs out of state up to 5% of its total prescription orders dispensed or distributed.", "21 USC 353a(b)(3)(B)(ii)"),
    ("F005", "PRA", "rule", "A drug compounded for an identified patient in line with section 503A does not have to be made under FDA current good manufacturing practice.", "21 USC 353a(a); 21 USC 351(a)(2)(B)"),
    ("F006", "PRA", "rule", "A registered 503B outsourcing facility may supply compounded drugs without prescriptions for identified individual patients.", "21 USC 353b(d)(4)(C)"),
    ("F007", "PRA", "condition", "A 503B outsourcing facility may compound from a bulk drug substance only if the substance is on the FDA clinical need list or the drug is on the FDA drug shortage list.", "21 USC 353b(a)(2)(A)"),
    ("F008", "PRA", "sign", "A 503B compounded drug sent out other than on a prescription for an identified patient must be labeled \"Office Use Only\" as well as \"Not for resale\".", "21 USC 353b(a)(10)(A)(iii)(IX)"),
    ("F009", "PRA", "role", "Compounding in a 503B outsourcing facility must be done by, or under the direct supervision of, a licensed pharmacist, although the facility itself need not be a licensed pharmacy.", "21 USC 353b(a); 21 USC 353b(d)(4)(B)"),
    ("F010", "PRA", "number", "Under USP <797>, administration of an immediate-use compounded sterile preparation must begin within 4 hours of the start of preparation.", "WA board, USP <797> text, 1.3, item 6"),
    ("F011", "PRA", "number", "Under USP <797>, an immediate-use compounded sterile preparation may involve no more than 3 different sterile products.", "WA board, USP <797> text, 1.3, item 4"),
    ("F012", "PRA", "number", "Under USP <797>, a Category 1 sterile preparation has a beyond-use date of at most 12 hours at controlled room temperature or 24 hours refrigerated.", "USP fact sheet, Revised <797>, Category 1"),
    ("F013", "PRA", "condition", "Under USP <797>, Category 1 sterile preparations may be made in a hood placed in an unclassified segregated compounding area, but Category 2 preparations need a cleanroom suite.", "USP fact sheet, Category 1 and Category 2"),
    ("F014", "PRA", "number", "Under USP <797>, an aseptically processed Category 2 preparation made from only sterile starting components, with no sterility test, has a beyond-use date of 4 days at room temperature, 10 days refrigerated or 45 days frozen.", "USP fact sheet, Revised <797>, Category 2"),
    ("F015", "PRA", "number", "Under USP <797>, an aseptically processed Category 2 preparation made with a nonsterile starting component, with no sterility test, has a beyond-use date of 1 day at room temperature or 4 days refrigerated.", "WA board, USP <797> text, 14.3, Table 13"),
    ("F016", "PRA", "number", "Under USP <797>, staff who make Category 1 and 2 sterile preparations must pass the aseptic manipulation competency at the start and at least every 6 months.", "WA board, USP <797> text, 2.3 competency in aseptic manipulation"),
    ("F018", "PRA", "rule", "Under USP <797>, an opened single-dose ampule may not be stored for any length of time.", "WA board, USP <797> text, 15.1"),
    ("F019", "PRA", "number", "Under USP <797>, a conventionally manufactured multiple-dose vial may be used for up to 28 days after first puncture unless the manufacturer states otherwise.", "WA board, USP <797> text, 15.2"),
    ("F020", "PRA", "number", "Under USP <797>, classified areas and hoods must be recertified at least every 6 months.", "WA board, USP <797> text, 5. Certification"),
    ("F021", "PRA", "number", "Under USP <797>, a pharmacy making Category 1 and 2 preparations must sample surfaces in classified areas for microbes at least monthly.", "WA board, USP <797> text, 6.3.1"),
    ("F023", "PRA", "number", "Under USP <795>, a nonpreserved aqueous preparation without specific stability data has a 14-day beyond-use date.", "USP fact sheet, Revised <795>"),
    ("F024", "PRA", "number", "Under USP <795>, a preserved aqueous preparation without specific stability data has a 35-day beyond-use date.", "USP fact sheet, Revised <795>"),
    ("F025", "PRA", "number", "Under USP <795>, a nonaqueous oral liquid without specific stability data has a 90-day beyond-use date.", "USP fact sheet, Revised <795>"),
    ("F026", "PRA", "number", "Under USP <795>, a nonaqueous dosage form other than an oral liquid, without specific stability data, has a 180-day beyond-use date.", "USP fact sheet, Revised <795>"),
    ("F027", "PRA", "number", "Under USP <795>, a component with no vendor expiration date may not be used more than 3 years after the pharmacy receives it.", "WA board, USP <795> text, 6.2.2"),
    ("F028", "PRA", "rule", "Under USP <795>, reconstituting a conventional nonsterile product by its approved labeling directions is outside the chapter, so its compounding rules do not apply.", "WA board, USP <795> text, scope"),
    ("F029", "PRA", "number", "Under USP <800>, antineoplastic drugs that need manipulation must be stored in an externally ventilated, negative-pressure room with at least 12 air changes an hour.", "WA board, USP <800> text, 5.2 storage"),
    ("F030", "PRA", "number", "Under USP <800>, chemotherapy gloves should be changed every 30 minutes unless the maker recommends otherwise.", "WA board, USP <800> text, 7.1 gloves"),
    ("F031", "PRA", "number", "Under USP <800>, two pairs of chemotherapy gloves are required for compounding hazardous drugs, sterile or nonsterile.", "WA board, USP <800> text, 7"),
    ("F032", "PRA", "number", "Under USP <800>, a gown with no permeation information must be changed every 2 to 3 hours or right after a spill or splash.", "WA board, USP <800> text, 7.2 gowns"),
    ("F033", "PRA", "rule", "Under USP <800>, a closed-system transfer device must be used when administering an antineoplastic drug if the dosage form allows it.", "WA board, USP <800> text, 5.4"),
    ("F034", "PRA", "rule", "Under USP <800>, antineoplastic drugs must be unpacked in an area with neutral or negative pressure, never in a positive-pressure area.", "WA board, USP <800> text, 5.1 receipt"),
    ("F035", "PRA", "number", "Under the Drug Supply Chain Security Act, a pharmacy must keep transaction information and transaction statements for at least 6 years.", "21 USC 360eee-1(d)(1)(A)(iii)"),
    ("F036", "PRA", "number", "A pharmacy that determines a product is illegitimate must notify FDA and affected trading partners within 24 hours.", "21 USC 360eee-1(d)(4)(B)(ii)"),
    ("F037", "PRA", "number", "When investigating a suspect product, a pharmacy must verify the product identifier on at least 3 packages or 10% of the product, whichever is greater.", "21 USC 360eee-1(d)(4)(A)(ii)(II)"),
    ("F038", "PRA", "condition", "A pharmacy selling a drug to another pharmacy to fill a specific patient need does not have to pass on Drug Supply Chain Security Act transaction documents.", "21 USC 360eee-1(d)(1)(A)(ii)"),
    ("F039", "PRA", "rule", "A pharmacy no longer has to be given transaction history when it buys a drug under the Drug Supply Chain Security Act; that requirement ended in November 2023.", "21 USC 360eee-1(k)(1)"),
    ("F040", "PRA", "role", "A pharmacy may have a wholesaler keep its Drug Supply Chain Security Act transaction records under a written agreement, but the pharmacy must keep a copy of the agreement and stays legally responsible for the records.", "21 USC 360eee-1(d)(1)(B)"),
    ("F041", "PRA", "number", "A pharmacy must give FDA or a state official transaction data for a recall or suspect product investigation within 2 business days of the request.", "21 USC 360eee-1(d)(1)(D)"),
    ("F042", "PRA", "definition", "Under federal law a drug held in insanitary conditions where it may have been contaminated is adulterated, even if no contamination is found.", "21 USC 351(a)(2)(A)"),
    ("F043", "PRA", "definition", "Under federal law, dispensing a prescription drug without a valid prescription or an authorized refill makes the drug misbranded.", "21 USC 353(b)(1)"),
    ("F044", "PRA", "definition", "In a Class I recall there is a reasonable probability that the product will cause serious adverse health consequences or death.", "21 CFR 7.3(m)(1)"),
    ("F045", "PRA", "definition", "In a Class II recall the product may cause temporary or medically reversible harm, or the probability of serious harm is remote.", "21 CFR 7.3(m)(2)"),
    ("F046", "PRA", "definition", "A firm that removes a product over a minor violation that FDA would not take legal action on is making a market withdrawal, not a recall.", "21 CFR 7.3(j)"),
    ("F047", "PRA", "role", "Only the manufacturer may reimport a prescription drug that was made in the United States and exported, unless FDA permits it for emergency medical care.", "21 CFR 203.10"),
    ("F049", "PRA", "sign", "A nonprescription drug whose label carries the symbol \"Rx only\" before dispensing is misbranded.", "21 USC 353(b)(4)(B); 21 USC 353(b)(4)(A)"),
    ("F050", "PRA", "number", "Under HIPAA, a pharmacy must notify affected patients of a breach of unsecured health information without unreasonable delay and within 60 calendar days of discovering it.", "45 CFR 164.404(b)"),
    ("F051", "PRA", "number", "Under HIPAA, a breach affecting fewer than 500 people is reported to HHS within 60 days after the end of the calendar year of discovery.", "45 CFR 164.408(c)"),
    ("F052", "PRA", "number", "Under HIPAA, a breach involving more than 500 residents of one state must also be reported to prominent media outlets there.", "45 CFR 164.406(a)"),
    ("F053", "PRA", "number", "Under HIPAA, a patient may ask for an accounting of disclosures covering up to the previous 6 years.", "45 CFR 164.528(a)(1)"),
    ("F054", "PRA", "rule", "Under HIPAA, disclosures made for treatment, payment and health care operations do not have to appear in an accounting of disclosures.", "45 CFR 164.528(a)(1)(i)"),
    ("F055", "PRA", "rule", "The HIPAA minimum necessary standard does not limit what a pharmacist discloses to a prescriber for treatment.", "45 CFR 164.502(b)(2)(i)"),
    ("F057", "PRA", "condition", "Under HIPAA, a pharmacy must agree to keep a prescription from a health plan for payment purposes when the patient has paid for it in full and the disclosure is not required by law.", "45 CFR 164.522(a)(1)(vi)"),
    ("F058", "PRA", "condition", "Under HIPAA, marketing that uses patient information needs written authorization unless it is a face-to-face communication or a promotional gift of nominal value.", "45 CFR 164.508(a)(3)"),
    ("F059", "PRA", "number", "Under HIPAA, a pharmacy must act on a patient request to amend a record within 60 days.", "45 CFR 164.526(b)(2)(i)"),
    ("F060", "PRA", "number", "Under the OSHA bloodborne pathogens standard, hepatitis B vaccination must be offered to a pharmacist with occupational exposure within 10 working days of initial assignment.", "29 CFR 1910.1030(f)(2)(i)"),
    ("F062", "PRA", "rule", "Under OSHA rules, a contaminated needle that has to be recapped must be recapped with a mechanical device or a one-handed technique.", "29 CFR 1910.1030(d)(2)(vii)"),
    ("F063", "PRA", "role", "An employee or agent of a prescriber may phone or send the prescriber's controlled substance prescription to a pharmacist, but only the practitioner may issue it.", "21 CFR 1306.03"),
    ("F064", "PRA", "role", "A hospital resident with no DEA registration may prescribe controlled substances under the hospital registration number followed by a specific internal code.", "21 CFR 1301.22(c)"),
    ("F065", "PRA", "role", "Under DEA rules a pharmacist intern whom the state authorizes to dispense controlled substances under a licensed pharmacist's supervision counts as a pharmacist.", "21 CFR 1300.01(b), pharmacist"),
    ("F066", "MED", "condition", "A pharmacist may prepare a Schedule II prescription from a fax, but must see the original signed prescription before dispensing, unless a fax exception applies.", "21 CFR 1306.11(a)"),
    ("F067", "MED", "condition", "For a resident of a long-term care facility, a faxed Schedule II prescription serves as the original.", "21 CFR 1306.11(f)"),
    ("F068", "MED", "condition", "For a hospice patient, a faxed prescription for a Schedule II narcotic serves as the original written prescription.", "21 CFR 1306.11(g)"),
    ("F069", "MED", "condition", "A faxed prescription for a Schedule II narcotic serves as the original when the drug is to be compounded for direct administration to a patient by injection or infusion.", "21 CFR 1306.11(e)"),
    ("F070", "MED", "number", "A prescriber may issue several Schedule II prescriptions at one visit for a total of up to a 90-day supply.", "21 CFR 1306.12(b)(1)"),
    ("F071", "MED", "rule", "When a prescriber issues multiple Schedule II prescriptions, each later one must state the earliest date it may be filled, and no pharmacist may fill it before that date.", "21 CFR 1306.12(b)(1)(ii); 21 CFR 1306.14(e)"),
    ("F072", "MED", "rule", "A Schedule II prescription may never be refilled, whatever the prescriber writes on it.", "21 CFR 1306.12(a)"),
    ("F073", "MED", "number", "After an emergency oral Schedule II prescription, the prescriber must get a signed prescription to the pharmacy within 7 days.", "21 CFR 1306.11(d)(4)"),
    ("F074", "MED", "sign", "The follow-up prescription for an emergency oral Schedule II order must carry the words \"Authorization for Emergency Dispensing\" and the date of the oral order.", "21 CFR 1306.11(d)(4)"),
    ("F075", "MED", "role", "If the prescriber does not send the follow-up prescription for an emergency oral Schedule II order, the pharmacist must notify the nearest DEA office.", "21 CFR 1306.11(d)(4)"),
    ("F076", "MED", "condition", "An oral Schedule II prescription is an emergency only if the drug is needed immediately, no suitable alternative outside Schedule II exists and a written prescription cannot reasonably be provided first.", "21 CFR 290.10"),
    ("F077", "MED", "number", "When a pharmacy runs short and partly fills a Schedule II prescription, the rest must be supplied within 72 hours or a new prescription is needed.", "21 CFR 1306.13(a)"),
    ("F078", "MED", "number", "When a patient asks for a partial fill of a Schedule II prescription, the rest must be filled within 30 days of the date the prescription was written.", "21 CFR 1306.13(b)(2); 21 CFR 1306.13(b)(1)(iii)"),
    ("F079", "MED", "number", "A Schedule II prescription for a terminally ill or long-term care facility patient may be filled in parts for up to 60 days from the issue date.", "21 CFR 1306.13(c)"),
    ("F080", "MED", "sign", "A partly filled Schedule II prescription for a terminally ill patient that lacks the notation \"terminally ill\" is treated as filled in violation of the law.", "21 CFR 1306.13(c)"),
    ("F081", "MED", "number", "Partial fills of a Schedule III, IV or V prescription may continue for up to 6 months from the issue date, as long as the total does not exceed the quantity prescribed.", "21 CFR 1306.23"),
    ("F082", "MED", "number", "A Schedule III or IV prescription may be refilled at most 5 times and never more than 6 months after the date it was issued.", "21 CFR 1306.22(a)"),
    ("F083", "MED", "condition", "A prescriber may add refills to a Schedule III or IV prescription by phone only while the total stays within five refills and six months of the original issue date.", "21 CFR 1306.22(e)"),
    ("F084", "MED", "condition", "An additional Schedule III or IV refill authorized by phone may not be for more than the quantity of the original filling.", "21 CFR 1306.22(e)(3)"),
    ("F085", "MED", "rule", "When a pharmacist only initials and dates the back of a Schedule III or IV refill, the full quantity on the prescription is deemed to have been dispensed.", "21 CFR 1306.22(d)"),
    ("F087", "MED", "number", "Refill information for a Schedule III, IV or V prescription may be transferred one time only between pharmacies that do not share a real-time online database.", "21 CFR 1306.25(a)"),
    ("F088", "MED", "rule", "A pharmacist who transfers out a paper Schedule III refill prescription must write \"VOID\" on its face.", "21 CFR 1306.25(b)(2)(i)"),
    ("F089", "MED", "condition", "An unfilled electronic Schedule II prescription may be transferred once to another retail pharmacy at the patient's request, if state law allows.", "21 CFR 1306.08(e); 21 CFR 1306.08(g)"),
    ("F090", "MED", "rule", "An unfilled electronic controlled substance prescription must stay in electronic form when transferred; it may not be converted to a fax.", "21 CFR 1306.08(f)(1)"),
    ("F091", "MED", "role", "The transfer of an electronic controlled substance prescription must be communicated directly between two licensed pharmacists.", "21 CFR 1306.08(f)(3)"),
    ("F092", "MED", "role", "The prescriber has the main responsibility for a proper controlled substance prescription, but the pharmacist who fills it has a corresponding responsibility.", "21 CFR 1306.04(a)"),
    ("F093", "MED", "rule", "A practitioner may not write a prescription to obtain controlled substances as office stock for general dispensing to patients.", "21 CFR 1306.04(b)"),
    ("F094", "MED", "rule", "A pharmacist may not fill a prescription for methadone, a Schedule II narcotic, written to treat opioid use disorder; such treatment is dispensed directly by a registered opioid treatment program.", "21 CFR 1306.07(a); 21 CFR 1308.12(c)"),
    ("F095", "MED", "number", "A practitioner who is not an opioid treatment program may dispense up to a three-day supply of a narcotic to start opioid use disorder treatment while arranging referral, and may not renew it.", "21 CFR 1306.07(b)"),
    ("F096", "MED", "condition", "A Schedule III, IV or V drug such as buprenorphine may be prescribed to treat opioid use disorder.", "21 CFR 1306.04(c); 21 CFR 1308.13(e)(2)"),
    ("F098", "MED", "sign", "A prescription for gamma-hydroxybutyric acid must state on its face the patient's medical need for the drug.", "21 CFR 1306.05(c)"),
    ("F099", "MED", "rule", "A controlled substance prescription must be dated and signed on the day it is issued, so it cannot be postdated.", "21 CFR 1306.05(a)"),
    ("F100", "MED", "rule", "A controlled substance prescription that is generated by computer and then printed or faxed is valid only if the practitioner signs it by hand.", "21 CFR 1306.05(d)"),
    ("F101", "MED", "sign", "The dispensing label on a Schedule II, III or IV drug must carry the warning that federal law prohibits transferring it to anyone other than the patient.", "21 CFR 290.5"),
    ("F102", "MED", "number", "A Schedule II drug for an institutionalized patient may be dispensed without full prescription labeling only when no more than a 7-day supply is dispensed at one time.", "21 CFR 1306.14(c)(1)"),
    ("F103", "MED", "rule", "A pharmacy must give a required Medication Guide with refills as well as with new prescriptions.", "21 CFR 208.1(a); 21 CFR 208.24(e)"),
    ("F104", "MED", "rule", "If the prescriber directs that a Medication Guide be withheld but the patient asks for the information, the pharmacist must provide the guide.", "21 CFR 208.26(b)"),
    ("F105", "MED", "number", "A patient in a hospital or long-term care facility must get the oral contraceptive package insert before the first dose and every 30 days after that.", "21 CFR 310.501(b)(2)"),
    ("F106", "MED", "rule", "A pharmacy must give the FDA side effects statement with the 1-800 reporting number on both new and refill prescriptions, for example on a sticker, a vial cap or a separate sheet.", "21 CFR 209.11; 21 CFR 209.10(a)"),
    ("F107", "MED", "role", "A prescription drug may be dispensed without child-resistant packaging when the prescriber directs it in the order or the purchaser requests it.", "15 USC 1473(b)"),
    ("F108", "MED", "rule", "Sublingual nitroglycerin is exempt from child-resistant packaging.", "16 CFR 1700.14(a)(10)(i)"),
    ("F109", "MED", "number", "Prednisone tablets are exempt from child-resistant packaging when the package holds no more than 105 mg of the drug.", "16 CFR 1700.14(a)(10)(x)"),
    ("F112", "MED", "role", "For Medicaid patients, federal law requires the pharmacist to offer to discuss the medication with the patient or caregiver who presents a prescription.", "42 USC 1396r-8(g)(2)(A)(ii)(I)"),
    ("F114", "MED", "role", "In a long-term care facility, a licensed pharmacist must review each resident's drug regimen at least once a month.", "42 CFR 483.45(c)(1)"),
    ("F115", "MED", "role", "A consultant pharmacist who finds a drug regimen irregularity in a long-term care facility must report it to the attending physician, the medical director and the director of nursing.", "42 CFR 483.45(c)(4)"),
    ("F116", "MED", "rule", "An FDA-designated interchangeable biological product may be substituted for the reference product without the prescriber's intervention.", "42 USC 262(i)(3)"),
    ("F117", "MED", "definition", "Two approved products are therapeutic equivalents only if they are pharmaceutical equivalents and bioequivalence has been shown.", "21 CFR 314.3(b), therapeutic equivalents"),
    ("F118", "MED", "definition", "Two products with the same therapeutic moiety but a different salt or dosage form are pharmaceutical alternatives, not pharmaceutical equivalents.", "21 CFR 314.3(b), pharmaceutical alternatives; 21 CFR 314.3(b), pharmaceutical equivalents"),
    ("F119", "MED", "definition", "Pharmaceutical equivalents may contain different inactive ingredients.", "21 CFR 314.3(b), pharmaceutical equivalents"),
    ("F121", "MED", "rule", "A pharmacist who gives a vaccine on the Vaccine Injury Table must record its date, manufacturer and lot number, and the name, address and title of the person who gave it.", "42 USC 300aa-25(a)"),
    ("F123", "MED", "role", "A pharmacist must verify the patient's identity before filling a buprenorphine prescription issued by telemedicine under the DEA opioid use disorder rule.", "21 CFR 1306.51(b)(4)"),
    ("F125", "REG", "number", "After the initial inventory, a pharmacy must take a new inventory of all controlled substances at least every 2 years.", "21 CFR 1304.11(c)"),
    ("F126", "REG", "rule", "A new pharmacy that opens with no controlled substances on hand must record that fact as its initial inventory.", "21 CFR 1304.11(b)"),
    ("F127", "REG", "sequence", "When a drug is newly placed in a schedule, a pharmacy must inventory its stock of that drug on the effective date of the rule, not at the next biennial inventory.", "21 CFR 1304.11(d)"),
    ("F128", "REG", "number", "For an opened container of a Schedule III, IV or V drug, a pharmacy may estimate the count at inventory unless the container holds more than 1,000 tablets or capsules; a Schedule II drug is always counted exactly.", "21 CFR 1304.11(e)(6)(ii)"),
    ("F129", "REG", "rule", "A controlled substance inventory must state whether it was taken at the opening or the close of business.", "21 CFR 1304.11(a)"),
    ("F130", "REG", "rule", "DEA rules do not require a pharmacy to keep a perpetual inventory of controlled substances.", "21 CFR 1304.21(a)"),
    ("F131", "REG", "number", "DEA requires a pharmacy to keep controlled substance records and inventories for at least 2 years.", "21 CFR 1304.04(a)"),
    ("F132", "REG", "rule", "A pharmacy must file paper Schedule II prescriptions in their own separate file.", "21 CFR 1304.04(h)(2)"),
    ("F133", "REG", "sign", "A paper Schedule III, IV or V prescription not kept in its own file must be stamped in red with a \"C\" at least 1 inch high in the lower right corner, unless a qualifying computer system is used.", "21 CFR 1304.04(h)(4)"),
    ("F134", "REG", "rule", "Executed order forms and inventories may not be moved to a central records location; they stay at the registered pharmacy.", "21 CFR 1304.04(b)(1)"),
    ("F136", "REG", "rule", "A pharmacy may keep Schedule III, IV and V inventories and records with its ordinary business records if they are readily retrievable.", "21 CFR 1304.04(h)(3)"),
    ("F137", "REG", "number", "A DEA Form 222 is valid for 60 days after the purchaser executes it.", "21 CFR 1305.13(b)"),
    ("F138", "REG", "rule", "A pharmacy ordering on a single-sheet DEA Form 222 keeps a copy and sends the original to the supplier.", "21 CFR 1305.13(a)"),
    ("F139", "REG", "rule", "A DEA Form 222 with an erasure or any alteration may not be corrected; the pharmacy must complete a new form.", "21 CFR 1305.15; 21 CFR 1305.15(d)"),
    ("F140", "REG", "number", "A power of attorney to sign DEA Forms 222 must be signed by the registrant, the person receiving the power and two witnesses.", "21 CFR 1305.05(d)"),
    ("F142", "REG", "sequence", "When an unfilled DEA Form 222 is lost in transit, the pharmacy must complete a second form and attach a statement giving the number and date of the lost form.", "21 CFR 1305.16(a)"),
    ("F143", "REG", "role", "If blank DEA Forms 222 are stolen from the pharmacy, the pharmacy must report it immediately to the DEA Special Agent in Charge with the serial numbers.", "21 CFR 1305.16(b)"),
    ("F144", "REG", "rule", "A DEA Form 222 may list only one supplier, and only one item on each numbered line.", "21 CFR 1305.12(b); 21 CFR 1305.12(c)"),
    ("F145", "REG", "rule", "An electronic controlled substance order may include Schedule III to V and noncontrolled drugs along with Schedule II drugs.", "21 CFR 1305.21(c)"),
    ("F146", "REG", "number", "A pharmacy's DEA registration is renewed every 3 years.", "21 CFR 1301.13(d)"),
    ("F147", "REG", "number", "A pharmacy may supply controlled substances to other registered practitioners without a distributor registration if they stay within 5% of all controlled dosage units it distributes and dispenses in the calendar year.", "21 CFR 1307.11(a)(1)(iv)"),
    ("F148", "REG", "rule", "A pharmacy that sells a Schedule II drug to another registered pharmacy must receive a DEA Form 222 or its electronic equivalent from the buyer.", "21 CFR 1307.11(a)(1)(iii); 21 CFR 1305.03"),
    ("F149", "REG", "number", "A pharmacy owner selling the business to another registrant must send DEA the details of the transfer at least 14 days before the transfer date.", "21 CFR 1301.52(d)"),
    ("F150", "REG", "rule", "A pharmacy chain needs a separate DEA registration for each location where controlled substances are dispensed.", "21 CFR 1301.12(a)"),
    ("F152", "REG", "number", "A pharmacy must notify the DEA field office in writing of a theft or significant loss of controlled substances within one business day of discovery.", "21 CFR 1301.76(b)"),
    ("F153", "REG", "number", "A pharmacy must file DEA Form 106 online within 45 days after discovering a theft or significant loss of controlled substances.", "21 CFR 1301.76(b)"),
    ("F154", "REG", "role", "When a controlled substance shipment is lost on its way from a wholesaler to a pharmacy, the supplier must report the loss to DEA.", "21 CFR 1301.74(c)"),
    ("F155", "REG", "number", "When a pharmacy destroys controlled substance stock on site, two of its employees must witness the destruction and sign DEA Form 41.", "21 CFR 1304.21(e); 21 CFR 1317.95(d)(2)"),
    ("F156", "REG", "rule", "In a hospital, the part of a controlled substance left in a syringe after a dose is given to a patient must be recorded but needs no DEA Form 41.", "21 CFR 1304.21(e)"),
    ("F157", "REG", "rule", "A pharmacy returning a Schedule II drug to a supplier for a return or recall must use an order form.", "21 CFR 1317.10(b)"),
    ("F158", "REG", "rule", "A pharmacy must have its DEA registration modified before it may run a collection receptacle for patients' unused controlled substances.", "21 CFR 1317.40(a)"),
    ("F159", "REG", "rule", "Drugs placed in a pharmacy collection receptacle may not be counted, sorted or inventoried by staff.", "21 CFR 1317.75(c)"),
    ("F160", "REG", "role", "A patient, not a pharmacy employee, must place unused controlled substances in a pharmacy collection receptacle.", "21 CFR 1317.75(c)"),
    ("F161", "REG", "number", "A long-term care facility must place a resident's discontinued controlled substances in an authorized collection receptacle within 3 business days.", "21 CFR 1317.80(a)"),
    ("F163", "REG", "rule", "A person who consents to a DEA administrative inspection may withdraw the consent at any time during the inspection.", "21 CFR 1316.08(b)(6)"),
    ("F164", "REG", "role", "FDA, not the recalling firm, assigns a drug recall its class of I, II or III.", "21 CFR 7.3(m)"),
    ("F165", "REG", "rule", "A first violation of the Food, Drug, and Cosmetic Act can bring up to 1 year in prison even with no intent to defraud; intent or a prior conviction raises the maximum to 3 years.", "21 USC 333(a)"),
    ("F168", "REG", "sequence", "A person seeking more than $1,000 from a vaccine administrator for a covered vaccine injury must first petition the National Vaccine Injury Compensation Program.", "42 USC 300aa-11(a)(2)(A)"),
    ("F170", "OPS", "sequence", "A pharmacist who receives a paper prescription marked as a failed electronic transmission to another pharmacy must check with that pharmacy before dispensing it.", "21 CFR 1311.200(h)"),
    ("F171", "OPS", "number", "A pharmacy must report a security incident affecting electronic controlled substance prescription records to DEA within one business day.", "21 CFR 1311.215(c)"),
    ("F174", "OPS", "rule", "If any required information on an electronic controlled substance prescription is altered in transmission, the prescription is invalid and may not be dispensed.", "21 CFR 1306.08(d)"),
    ("F175", "OPS", "condition", "For Medicare Part D prescriptions, a computer-generated fax may be used only when a temporary transmission failure prevents electronic prescribing.", "42 CFR 423.160(a)(3)(ii)"),
    ("F176", "OPS", "number", "A computer system for Schedule III and IV refills must provide each day's refill printout to the pharmacy within 72 hours of dispensing.", "21 CFR 1306.22(f)(3)"),
    ("F177", "OPS", "rule", "A pharmacy with a computerized Schedule III and IV refill system may use a daily signed log book in place of the daily printout.", "21 CFR 1306.22(f)(3)"),
    ("F178", "OPS", "rule", "A pharmacy sending a paper Schedule III, IV or V prescription to a central fill pharmacy must write \"CENTRAL FILL\" on the face of the original.", "21 CFR 1306.27(a)(1)"),
    ("F179", "OPS", "rule", "A central fill pharmacy may not prepare a Schedule II prescription from an emergency oral order.", "21 CFR 1306.11(d)(5)"),
    ("F180", "OPS", "sign", "The label on a Schedule III, IV or V drug filled at a central fill pharmacy must show the retail pharmacy's name and address and a unique identifier for the central fill pharmacy.", "21 CFR 1306.24(b)"),
    ("F181", "OPS", "condition", "A central fill pharmacy may fill controlled substance prescriptions for a retail pharmacy only if the two have a contract for it or share a common owner.", "21 CFR 1300.01(b), central fill pharmacy"),
    ("F182", "OPS", "rule", "A retail pharmacy may run an automated dispensing system at a long-term care facility only with a separate DEA registration at that facility.", "21 CFR 1301.27(b)"),
    ("F183", "OPS", "number", "A pharmacy may sell one purchaser no more than 3.6 grams of pseudoephedrine base in a calendar day.", "21 CFR 1314.20(a)"),
    ("F184", "OPS", "number", "Federal law makes it illegal for a person to buy more than 9 grams of pseudoephedrine base at retail in 30 days.", "21 USC 844(a)"),
    ("F185", "OPS", "number", "A pharmacy must keep each pseudoephedrine logbook entry for at least 2 years.", "21 CFR 1314.30(e)"),
    ("F186", "OPS", "condition", "A sale of a single package with no more than 60 mg of pseudoephedrine does not have to be entered in the logbook.", "21 CFR 1314.30(a)"),
    ("F187", "OPS", "number", "A pharmacy must renew its DEA self-certification for selling pseudoephedrine products every year.", "21 CFR 1314.40(b)"),
    ("F188", "OPS", "rule", "A pharmacy chain needs a separate self-certification for each store that sells pseudoephedrine products at retail.", "21 CFR 1314.40(c)"),
    ("F189", "OPS", "number", "A written report of an unusual or excessive loss of pseudoephedrine products must be filed with DEA within 15 days.", "21 CFR 1314.15(c); 21 CFR 1314.15(a)"),
    ("F190", "OPS", "rule", "Pseudoephedrine may be displayed where customers walk only if it is stored in a locked cabinet.", "21 CFR 1314.25(b)"),
    ("F192", "OPS", "number", "Without a prescription, a pharmacist may sell one purchaser no more than 120 mL (4 ounces) of a nonopium Schedule V liquid in 48 hours.", "21 CFR 1306.26(b)"),
    ("F193", "OPS", "role", "A pharmacist must make a nonprescription sale of a controlled cough preparation, but a nonpharmacist employee may then take the payment and hand it over.", "21 CFR 1306.26(a)"),
    ("F194", "OPS", "rule", "A pharmacist must enter each nonprescription sale of a controlled cough preparation in a bound record book.", "21 CFR 1306.26(e)"),
    ("F195", "OPS", "number", "A tablet that combines a nonnarcotic drug with up to 90 mg of codeine per unit, such as acetaminophen with codeine, is in Schedule III.", "21 CFR 1308.13(e)(1)(ii)"),
    ("F196", "OPS", "number", "A cough syrup with a nonnarcotic ingredient and no more than 200 mg of codeine per 100 mL is in Schedule V.", "21 CFR 1308.15(c)(1)"),
    ("F197", "OPS", "rule", "An FDA-approved drug product containing gamma-hydroxybutyric acid is in Schedule III.", "21 CFR 1308.13(c)(6)"),
    ("F198", "OPS", "rule", "A pharmacy may either lock Schedule II to V drugs in a substantial cabinet or disperse them through its noncontrolled stock to obstruct theft.", "21 CFR 1301.75(b)"),
    ("F201", "OPS", "condition", "A hospital pharmacy may receive drug samples from a manufacturer at the written request of a licensed prescriber; a retail pharmacy may not.", "21 USC 353(d)(3)(A); 21 CFR 203.3(q)"),
    ("F203", "OPS", "number", "A pharmacy under the EPA hazardous waste pharmaceutical rules may accumulate noncreditable waste on site for up to one year without a permit.", "40 CFR 266.502(f)(1)"),
    ("F204", "OPS", "condition", "Under EPA rules an expired hazardous drug can count as potentially creditable only if it is in original packaging, undispensed and less than one year past its expiration date.", "40 CFR 266.500, potentially creditable"),
    ("F205", "MED", "rule", "FDA-approved dronabinol oral solution is in Schedule II, so it follows the Schedule II prescription rules, while FDA-approved synthetic dronabinol in sesame oil in soft gelatin capsules is in Schedule III.", "21 CFR 1308.12(f)(2); 21 CFR 1308.13(g)(1)"),
]

EVIDENCE = {
 "F001": {
  "url": "https://www.govinfo.gov/content/pkg/USCODE-2024-title21/html/USCODE-2024-title21-chap9-subchapV-partA-sec353a.htm",
  "edition": "United States Code, 2024 edition",
  "locator": "21 USC 353a(a)(2)",
  "quote": "(2)(A) is by a licensed pharmacist or licensed physician in limited quantities before the receipt of a valid prescription order for such individual patient; and (B) is based on a history of the licensed pharmacist or licensed physician receiving valid prescription orders for the compounding of the drug product, which orders have been generated solely within an established relationship between— (i) the licensed pharmacist or licensed physician; and (ii)(I) such individual patient for whom the prescription order will be provided; or (II) the physician or other licensed practitioner who will write such prescription order."
 },
 "F002": {
  "url": "https://www.govinfo.gov/content/pkg/USCODE-2024-title21/html/USCODE-2024-title21-chap9-subchapV-partA-sec353a.htm",
  "edition": "United States Code, 2024 edition",
  "locator": "21 USC 353a(b)(1)(A)(i)",
  "quote": "(i) that— (I) comply with the standards of an applicable United States Pharmacopoeia or National Formulary monograph, if a monograph exists, and the United States Pharmacopoeia chapter on pharmacy compounding; (II) if such a monograph does not exist, are drug substances that are components of drugs approved by the Secretary; or (III) if such a monograph does not exist and the drug substance is not a component of a drug approved by the Secretary, that appear on a list developed by the Secretary through regulations issued by the Secretary under subsection (c);"
 },
 "F003": {
  "url": "https://www.govinfo.gov/content/pkg/USCODE-2024-title21/html/USCODE-2024-title21-chap9-subchapV-partA-sec353a.htm",
  "edition": "United States Code, 2024 edition",
  "locator": "21 USC 353a(b)(2)",
  "quote": "(2) Definition For purposes of paragraph (1)(D), the term \"essentially a copy of a commercially available drug product\" does not include a drug product in which there is a change, made for an identified individual patient, which produces for that patient a significant difference, as determined by the prescribing practitioner, between the compounded drug and the comparable commercially available drug product."
 },
 "F004": {
  "url": "https://www.govinfo.gov/content/pkg/USCODE-2024-title21/html/USCODE-2024-title21-chap9-subchapV-partA-sec353a.htm",
  "edition": "United States Code, 2024 edition",
  "locator": "21 USC 353a(b)(3)(B)(ii)",
  "quote": "(ii) that has not entered into the memorandum of understanding described in clause (i) and the licensed pharmacist, licensed pharmacy, or licensed physician distributes (or causes to be distributed) compounded drug products out of the State in which they are compounded in quantities that do not exceed 5 percent of the total prescription orders dispensed or distributed by such pharmacy or physician."
 },
 "F005": [
  {
   "url": "https://www.govinfo.gov/content/pkg/USCODE-2024-title21/html/USCODE-2024-title21-chap9-subchapV-partA-sec353a.htm",
   "edition": "United States Code, 2024 edition",
   "locator": "21 USC 353a(a)",
   "quote": "Sections 351(a)(2)(B), 352(f)(1), and 355 of this title shall not apply to a drug product if the drug product is compounded for an identified individual patient based on the receipt of a valid prescription order or a notation, approved by the prescribing practitioner, on the prescription order that a compounded product is necessary for the identified patient, if the drug product meets the requirements of this section"
  },
  {
   "url": "https://www.govinfo.gov/content/pkg/USCODE-2024-title21/html/USCODE-2024-title21-chap9-subchapV-partA-sec351.htm",
   "edition": "United States Code, 2024 edition",
   "locator": "21 USC 351(a)(2)(B)",
   "quote": "(B) if it is a drug and the methods used in, or the facilities or controls used for, its manufacture, processing, packing, or holding do not conform to or are not operated or administered in conformity with current good manufacturing practice"
  }
 ],
 "F006": {
  "url": "https://www.govinfo.gov/content/pkg/USCODE-2024-title21/html/USCODE-2024-title21-chap9-subchapV-partA-sec353b.htm",
  "edition": "United States Code, 2024 edition",
  "locator": "21 USC 353b(d)(4)(C)",
  "quote": "(C) An outsourcing facility may or may not obtain prescriptions for identified individual patients."
 },
 "F007": {
  "url": "https://www.govinfo.gov/content/pkg/USCODE-2024-title21/html/USCODE-2024-title21-chap9-subchapV-partA-sec353b.htm",
  "edition": "United States Code, 2024 edition",
  "locator": "21 USC 353b(a)(2)(A)",
  "quote": "does not compound using bulk drug substances (as defined in section 207.3(a)(4) of title 21, Code of Federal Regulations (or any successor regulation)), unless— (A)(i) the bulk drug substance appears on a list established by the Secretary identifying bulk drug substances for which there is a clinical need, by— (I) publishing a notice in the Federal Register proposing bulk drug substances to be included on the list, including the rationale for such proposal; (II) providing a period of not less than 60 calendar days for comment on the notice; and (III) publishing a notice in the Federal Register designating bulk drug substances for inclusion on the list; or (ii) the drug compounded from such bulk drug substance appears on the drug shortage list in effect under section 356e of this title at the time of compounding, distribution, and dispensing;"
 },
 "F008": {
  "url": "https://www.govinfo.gov/content/pkg/USCODE-2024-title21/html/USCODE-2024-title21-chap9-subchapV-partA-sec353b.htm",
  "edition": "United States Code, 2024 edition",
  "locator": "21 USC 353b(a)(10)(A)(iii)(IX)",
  "quote": "the statement \"Not for resale\", and, if the drug is dispensed or distributed other than pursuant to a prescription for an individual identified patient, the statement \"Office Use Only\""
 },
 "F009": [
  {
   "url": "https://www.govinfo.gov/content/pkg/USCODE-2024-title21/html/USCODE-2024-title21-chap9-subchapV-partA-sec353b.htm",
   "edition": "United States Code, 2024 edition",
   "locator": "21 USC 353b(a)",
   "quote": "shall not apply to a drug compounded by or under the direct supervision of a licensed pharmacist in a facility that elects to register as an outsourcing facility"
  },
  {
   "url": "https://www.govinfo.gov/content/pkg/USCODE-2024-title21/html/USCODE-2024-title21-chap9-subchapV-partA-sec353b.htm",
   "edition": "United States Code, 2024 edition",
   "locator": "21 USC 353b(d)(4)(B)",
   "quote": "(B) An outsourcing facility is not required to be a licensed pharmacy."
  }
 ],
 "F010": {
  "url": "https://doh.wa.gov/sites/default/files/2024-02/690-296-USP797SterileCompoundingAddendum.pdf",
  "edition": "January 2026 (DOH 690-296)",
  "locator": "WA board, USP <797> text, 1.3, item 6",
  "quote": "6. Administration begins within 4 h following the start of preparation. If administration has not begun within 4 h following the start of preparation, it must be promptly, appropriately, and safely discarded."
 },
 "F011": {
  "url": "https://doh.wa.gov/sites/default/files/2024-02/690-296-USP797SterileCompoundingAddendum.pdf",
  "edition": "January 2026 (DOH 690-296)",
  "locator": "WA board, USP <797> text, 1.3, item 4",
  "quote": "4. The preparation involves not more than 3 different sterile products."
 },
 "F012": {
  "url": "https://www.mbp.ms.gov/sites/default/files/2023-03/USP_Compounding_BUD_Fact_Sheet.pdf",
  "edition": "USP fact sheet, revised chapters published November 1, 2022",
  "locator": "USP fact sheet, Revised <797>, Category 1",
  "quote": "Revised <797> Category 1 ≤ 12 hours at CRT ≤ 24 hours in a refrigerator"
 },
 "F013": {
  "url": "https://www.mbp.ms.gov/sites/default/files/2023-03/USP_Compounding_BUD_Fact_Sheet.pdf",
  "edition": "USP fact sheet, revised chapters published November 1, 2022",
  "locator": "USP fact sheet, Category 1 and Category 2",
  "quote": "Category 1: CSPs must be prepared in an ISO Class 5 or better primary engineering control (PEC) that may be placed in an unclassified segregated compounding area (SCA) and have shorter BUDs. Category 2: CSPs must be prepared in a cleanroom suite and have longer BUDs."
 },
 "F014": {
  "url": "https://www.mbp.ms.gov/sites/default/files/2023-03/USP_Compounding_BUD_Fact_Sheet.pdf",
  "edition": "USP fact sheet, revised chapters published November 1, 2022",
  "locator": "USP fact sheet, Revised <797>, Category 2",
  "quote": "Aseptically processed, no sterility testing, only sterile starting components 4 days at CRT 10 days in a refrigerator 45 days in a freezer"
 },
 "F015": {
  "url": "https://doh.wa.gov/sites/default/files/2024-02/690-296-USP797SterileCompoundingAddendum.pdf",
  "edition": "January 2026 (DOH 690-296)",
  "locator": "WA board, USP <797> text, 14.3, Table 13",
  "quote": "Aseptically processed CSPs: Are Category 2 CSP BUDs established -No Sterility Testing Performed/Passed 133. as required? --Prepared from one or more nonsterile starting component(s): Controlled room temperature 1 day; Refrigerator 4 days"
 },
 "F016": {
  "url": "https://doh.wa.gov/sites/default/files/2024-02/690-296-USP797SterileCompoundingAddendum.pdf",
  "edition": "January 2026 (DOH 690-296)",
  "locator": "WA board, USP <797> text, 2.3 competency in aseptic manipulation",
  "quote": "For personnel compounding Category 1 and Category 2 CSPs, the aseptic manipulation competency must occur initially and at least every 6 months thereafter."
 },
 "F018": {
  "url": "https://doh.wa.gov/sites/default/files/2024-02/690-296-USP797SterileCompoundingAddendum.pdf",
  "edition": "January 2026 (DOH 690-296)",
  "locator": "WA board, USP <797> text, 15.1",
  "quote": "Opened single-dose ampules must not be stored for any time period."
 },
 "F019": {
  "url": "https://doh.wa.gov/sites/default/files/2024-02/690-296-USP797SterileCompoundingAddendum.pdf",
  "edition": "January 2026 (DOH 690-296)",
  "locator": "WA board, USP <797> text, 15.2",
  "quote": "Once initially entering or puncturing the multiple-dose container, the multiple-dose container must not be used for more than 28 days (see 〈51〉) unless otherwise specified by the manufacturer on the labeling."
 },
 "F020": {
  "url": "https://doh.wa.gov/sites/default/files/2024-02/690-296-USP797SterileCompoundingAddendum.pdf",
  "edition": "January 2026 (DOH 690-296)",
  "locator": "WA board, USP <797> text, 5. Certification",
  "quote": "Certification of the classified areas including the PEC must be performed initially, and recertification must be performed at least every 6 months"
 },
 "F021": [
  {
   "url": "https://doh.wa.gov/sites/default/files/2024-02/690-296-USP797SterileCompoundingAddendum.pdf",
   "edition": "January 2026 (DOH 690-296)",
   "locator": "WA board, USP <797> text, 6.3.1",
   "quote": "For entities compounding Category 1 and Category 2 CSPs,"
  },
  {
   "url": "https://doh.wa.gov/sites/default/files/2024-02/690-296-USP797SterileCompoundingAddendum.pdf",
   "edition": "January 2026 (DOH 690-296)",
   "locator": "WA board, USP <797> text, 6.3.1",
   "quote": "surface sampling of all classified areas, and pass-through chambers"
  },
  {
   "url": "https://doh.wa.gov/sites/default/files/2024-02/690-296-USP797SterileCompoundingAddendum.pdf",
   "edition": "January 2026 (DOH 690-296)",
   "locator": "WA board, USP <797> text, 6.3.1",
   "quote": "connecting to classified areas, must be conducted at least monthly"
  }
 ],
 "F023": {
  "url": "https://www.mbp.ms.gov/sites/default/files/2023-03/USP_Compounding_BUD_Fact_Sheet.pdf",
  "edition": "USP fact sheet, revised chapters published November 1, 2022",
  "locator": "USP fact sheet, Revised <795>",
  "quote": "Revised <795� Nonpreserved aqueous dosage forms (aw ≥ 0.60) = 14 days Preserved aqueous dosage forms (aw ≥ 0.60) = 35 days Oral liquids (nonaqueous) (aw < 0.60) = 90 days Other nonaqueous dosage forms (aw < 0.60) = 180 days The revised chapter addresses compounded nonsterile preparations (CNSPs) requiring shorter BUDs and BUDs for CNSPs that may be extended (e.g., CNSPs with a USP-NF monograph or stability information)."
 },
 "F024": {
  "url": "https://www.mbp.ms.gov/sites/default/files/2023-03/USP_Compounding_BUD_Fact_Sheet.pdf",
  "edition": "USP fact sheet, revised chapters published November 1, 2022",
  "locator": "USP fact sheet, Revised <795>",
  "quote": "Revised <795� Nonpreserved aqueous dosage forms (aw ≥ 0.60) = 14 days Preserved aqueous dosage forms (aw ≥ 0.60) = 35 days Oral liquids (nonaqueous) (aw < 0.60) = 90 days Other nonaqueous dosage forms (aw < 0.60) = 180 days The revised chapter addresses compounded nonsterile preparations (CNSPs) requiring shorter BUDs and BUDs for CNSPs that may be extended (e.g., CNSPs with a USP-NF monograph or stability information)."
 },
 "F025": {
  "url": "https://www.mbp.ms.gov/sites/default/files/2023-03/USP_Compounding_BUD_Fact_Sheet.pdf",
  "edition": "USP fact sheet, revised chapters published November 1, 2022",
  "locator": "USP fact sheet, Revised <795>",
  "quote": "Revised <795� Nonpreserved aqueous dosage forms (aw ≥ 0.60) = 14 days Preserved aqueous dosage forms (aw ≥ 0.60) = 35 days Oral liquids (nonaqueous) (aw < 0.60) = 90 days Other nonaqueous dosage forms (aw < 0.60) = 180 days The revised chapter addresses compounded nonsterile preparations (CNSPs) requiring shorter BUDs and BUDs for CNSPs that may be extended (e.g., CNSPs with a USP-NF monograph or stability information)."
 },
 "F026": {
  "url": "https://www.mbp.ms.gov/sites/default/files/2023-03/USP_Compounding_BUD_Fact_Sheet.pdf",
  "edition": "USP fact sheet, revised chapters published November 1, 2022",
  "locator": "USP fact sheet, Revised <795>",
  "quote": "Revised <795� Nonpreserved aqueous dosage forms (aw ≥ 0.60) = 14 days Preserved aqueous dosage forms (aw ≥ 0.60) = 35 days Oral liquids (nonaqueous) (aw < 0.60) = 90 days Other nonaqueous dosage forms (aw < 0.60) = 180 days The revised chapter addresses compounded nonsterile preparations (CNSPs) requiring shorter BUDs and BUDs for CNSPs that may be extended (e.g., CNSPs with a USP-NF monograph or stability information)."
 },
 "F027": {
  "url": "https://doh.wa.gov/sites/default/files/2024-02/690-326-USP795NonsterileCompoundingAddendum.pdf",
  "edition": "January 2026 (DOH 690-326)",
  "locator": "WA board, USP <795> text, 6.2.2",
  "quote": "lack a vendor’s expiration date must not be used by the compounding facility after 3 years from the date of receipt."
 },
 "F028": [
  {
   "url": "https://doh.wa.gov/sites/default/files/2024-02/690-326-USP795NonsterileCompoundingAddendum.pdf",
   "edition": "January 2026 (DOH 690-326)",
   "locator": "WA board, USP <795> text, scope",
   "quote": "re NOT required to meet the requirements of this chapter:"
  },
  {
   "url": "https://doh.wa.gov/sites/default/files/2024-02/690-326-USP795NonsterileCompoundingAddendum.pdf",
   "edition": "January 2026 (DOH 690-326)",
   "locator": "WA board, USP <795> text, scope",
   "quote": "Reconstitution: Reconstitution of a conventionally manufactured nonsterile product in accordance with the directions contained in the manufacturer approved labeling"
  }
 ],
 "F029": [
  {
   "url": "https://doh.wa.gov/sites/default/files/2024-03/690-370-USP800HazardousDrugsAddendum.pdf",
   "edition": "January 2025 (DOH 690-370)",
   "locator": "WA board, USP <800> text, 5.2 storage",
   "quote": "Antineoplastic HDs requiring manipulation other than counting or repackaging of final dosage forms"
  },
  {
   "url": "https://doh.wa.gov/sites/default/files/2024-03/690-370-USP800HazardousDrugsAddendum.pdf",
   "edition": "January 2025 (DOH 690-370)",
   "locator": "WA board, USP <800> text, 5.2 storage",
   "quote": "These HDs must be stored in an externally ventilated,"
  },
  {
   "url": "https://doh.wa.gov/sites/default/files/2024-03/690-370-USP800HazardousDrugsAddendum.pdf",
   "edition": "January 2025 (DOH 690-370)",
   "locator": "WA board, USP <800> text, 5.2 storage",
   "quote": "negative-pressure room with at least 12 air changes per"
  }
 ],
 "F030": [
  {
   "url": "https://doh.wa.gov/sites/default/files/2024-03/690-370-USP800HazardousDrugsAddendum.pdf",
   "edition": "January 2025 (DOH 690-370)",
   "locator": "WA board, USP <800> text, 7.1 gloves",
   "quote": "Chemotherapy gloves should be changed every 30"
  },
  {
   "url": "https://doh.wa.gov/sites/default/files/2024-03/690-370-USP800HazardousDrugsAddendum.pdf",
   "edition": "January 2025 (DOH 690-370)",
   "locator": "WA board, USP <800> text, 7.1 gloves",
   "quote": "minutes unless otherwise recommended by the"
  }
 ],
 "F031": {
  "url": "https://doh.wa.gov/sites/default/files/2024-03/690-370-USP800HazardousDrugsAddendum.pdf",
  "edition": "January 2025 (DOH 690-370)",
  "locator": "WA board, USP <800> text, 7",
  "quote": "Gowns, head, hair, shoe covers, and two pairs of chemotherapy gloves are required for compounding sterile and nonsterile HDs."
 },
 "F032": {
  "url": "https://doh.wa.gov/sites/default/files/2024-03/690-370-USP800HazardousDrugsAddendum.pdf",
  "edition": "January 2025 (DOH 690-370)",
  "locator": "WA board, USP <800> text, 7.2 gowns",
  "quote": "If no permeation information is available for the gowns used, change them every 2–3 hours or immediately after a spill or splash."
 },
 "F033": {
  "url": "https://doh.wa.gov/sites/default/files/2024-03/690-370-USP800HazardousDrugsAddendum.pdf",
  "edition": "January 2025 (DOH 690-370)",
  "locator": "WA board, USP <800> text, 5.4",
  "quote": "CSTDs must be used when administering antineoplastic HDs when the dosage form allows."
 },
 "F034": [
  {
   "url": "https://doh.wa.gov/sites/default/files/2024-03/690-370-USP800HazardousDrugsAddendum.pdf",
   "edition": "January 2025 (DOH 690-370)",
   "locator": "WA board, USP <800> text, 5.1 receipt",
   "quote": "Antineoplastic HDs and all HD APIs must be unpacked (i.e., removal from external shipping containers) in an area that is neutral/normal or negative pressure relative"
  },
  {
   "url": "https://doh.wa.gov/sites/default/files/2024-03/690-370-USP800HazardousDrugsAddendum.pdf",
   "edition": "January 2025 (DOH 690-370)",
   "locator": "WA board, USP <800> text, 5.1 receipt",
   "quote": "HDs must not be unpacked from"
  },
  {
   "url": "https://doh.wa.gov/sites/default/files/2024-03/690-370-USP800HazardousDrugsAddendum.pdf",
   "edition": "January 2025 (DOH 690-370)",
   "locator": "WA board, USP <800> text, 5.1 receipt",
   "quote": "areas or in positive pressure areas."
  }
 ],
 "F035": {
  "url": "https://www.govinfo.gov/content/pkg/USCODE-2024-title21/html/USCODE-2024-title21-chap9-subchapV-partH-sec360eee-1.htm",
  "edition": "United States Code, 2024 edition",
  "locator": "21 USC 360eee-1(d)(1)(A)(iii)",
  "quote": "(iii) shall capture transaction information (including lot level information, if provided), transaction history, and transaction statements, as necessary to investigate a suspect product, and maintain such information, history, and statements for not less than 6 years after the transaction."
 },
 "F036": {
  "url": "https://www.govinfo.gov/content/pkg/USCODE-2024-title21/html/USCODE-2024-title21-chap9-subchapV-partH-sec360eee-1.htm",
  "edition": "United States Code, 2024 edition",
  "locator": "21 USC 360eee-1(d)(4)(B)(ii)",
  "quote": "Upon determining that a product in the possession or control of the dispenser is an illegitimate product, the dispenser shall notify the Secretary and all immediate trading partners that the dispenser has reason to believe may have received such illegitimate product of such determination not later than 24 hours after making such determination."
 },
 "F037": {
  "url": "https://www.govinfo.gov/content/pkg/USCODE-2024-title21/html/USCODE-2024-title21-chap9-subchapV-partH-sec360eee-1.htm",
  "edition": "United States Code, 2024 edition",
  "locator": "21 USC 360eee-1(d)(4)(A)(ii)(II)",
  "quote": "verifying that the product identifier, including the standardized numerical identifier, of at least 3 packages or 10 percent of such suspect product, whichever is greater"
 },
 "F038": {
  "url": "https://www.govinfo.gov/content/pkg/USCODE-2024-title21/html/USCODE-2024-title21-chap9-subchapV-partH-sec360eee-1.htm",
  "edition": "United States Code, 2024 edition",
  "locator": "21 USC 360eee-1(d)(1)(A)(ii)",
  "quote": "(ii) prior to, or at the time of, each transaction in which the dispenser transfers ownership of a product (but not including dispensing to a patient or returns) shall provide the subsequent owner with transaction history, transaction information, and a transaction statement for the product, except that the requirements of this clause shall not apply to sales by a dispenser to another dispenser to fulfill a specific patient need;"
 },
 "F039": {
  "url": "https://www.govinfo.gov/content/pkg/USCODE-2024-title21/html/USCODE-2024-title21-chap9-subchapV-partH-sec360eee-1.htm",
  "edition": "United States Code, 2024 edition",
  "locator": "21 USC 360eee-1(k)(1)",
  "quote": "(k) Sunset The following requirements shall have no force or effect beginning on the date that is 10 years after November 27, 2013: (1) The provision and receipt of transaction history under this section."
 },
 "F040": {
  "url": "https://www.govinfo.gov/content/pkg/USCODE-2024-title21/html/USCODE-2024-title21-chap9-subchapV-partH-sec360eee-1.htm",
  "edition": "United States Code, 2024 edition",
  "locator": "21 USC 360eee-1(d)(1)(B)",
  "quote": "(B) Agreements with third parties A dispenser may enter into a written agreement with a third party, including an authorized wholesale distributor, under which the third party confidentially maintains the transaction information, transaction history, and transaction statements required to be maintained under this subsection on behalf of the dispenser. If a dispenser enters into such an agreement, the dispenser shall maintain a copy of the written agreement and shall not be relieved of the obligations of the dispenser under this subsection."
 },
 "F041": {
  "url": "https://www.govinfo.gov/content/pkg/USCODE-2024-title21/html/USCODE-2024-title21-chap9-subchapV-partH-sec360eee-1.htm",
  "edition": "United States Code, 2024 edition",
  "locator": "21 USC 360eee-1(d)(1)(D)",
  "quote": "in the event of a recall or for the purpose of investigating a suspect or an illegitimate product, a dispenser shall, not later than 2 business days after receiving the request or in another such reasonable time as determined by the Secretary, based on the circumstances of the request, provide the applicable transaction information, transaction statement, and transaction history which the dispenser received from the previous owner"
 },
 "F042": {
  "url": "https://www.govinfo.gov/content/pkg/USCODE-2024-title21/html/USCODE-2024-title21-chap9-subchapV-partA-sec351.htm",
  "edition": "United States Code, 2024 edition",
  "locator": "21 USC 351(a)(2)(A)",
  "quote": "(2)(A) if it has been prepared, packed, or held under insanitary conditions whereby it may have been contaminated with filth, or whereby it may have been rendered injurious to health;"
 },
 "F043": {
  "url": "https://www.govinfo.gov/content/pkg/USCODE-2024-title21/html/USCODE-2024-title21-chap9-subchapV-partA-sec353.htm",
  "edition": "United States Code, 2024 edition",
  "locator": "21 USC 353(b)(1)",
  "quote": "shall be dispensed only (i) upon a written prescription of a practitioner licensed by law to administer such drug, or (ii) upon an oral prescription of such practitioner which is reduced promptly to writing and filed by the pharmacist, or (iii) by refilling any such written or oral prescription if such refilling is authorized by the prescriber either in the original prescription or by oral order which is reduced promptly to writing and filed by the pharmacist. The act of dispensing a drug contrary to the provisions of this paragraph shall be deemed to be an act which results in the drug being misbranded while held for sale."
 },
 "F044": {
  "url": "https://www.ecfr.gov/api/renderer/v1/content/enhanced/current/title-21?part=7",
  "edition": "eCFR, current December 22, 2026",
  "locator": "21 CFR 7.3(m)(1)",
  "quote": "(1) Class I is a situation in which there is a reasonable probability that the use of, or exposure to, a violative product will cause serious adverse health consequences or death."
 },
 "F045": {
  "url": "https://www.ecfr.gov/api/renderer/v1/content/enhanced/current/title-21?part=7",
  "edition": "eCFR, current December 22, 2026",
  "locator": "21 CFR 7.3(m)(2)",
  "quote": "(2) Class II is a situation in which use of, or exposure to, a violative product may cause temporary or medically reversible adverse health consequences or where the probability of serious adverse health consequences is remote."
 },
 "F046": {
  "url": "https://www.ecfr.gov/api/renderer/v1/content/enhanced/current/title-21?part=7",
  "edition": "eCFR, current December 22, 2026",
  "locator": "21 CFR 7.3(j)",
  "quote": "(j) Market withdrawal means a firm's removal or correction of a distributed product which involves a minor violation that would not be subject to legal action by the Food and Drug Administration or which involves no violation, e.g., normal stock rotation practices, routine equipment adjustments and repairs, etc."
 },
 "F047": {
  "url": "https://www.ecfr.gov/api/renderer/v1/content/enhanced/current/title-21?part=203",
  "edition": "eCFR, current December 22, 2026",
  "locator": "21 CFR 203.10",
  "quote": "No prescription drug or drug composed wholly or partly of insulin that was manufactured in a State and exported from the United States may be reimported by anyone other than its manufacturer, except that FDA may grant permission to a person other than the manufacturer to reimport a prescription drug or insulin-containing drug if it determines that such reimportation is required for emergency medical care."
 },
 "F049": [
  {
   "url": "https://www.govinfo.gov/content/pkg/USCODE-2024-title21/html/USCODE-2024-title21-chap9-subchapV-partA-sec353.htm",
   "edition": "United States Code, 2024 edition",
   "locator": "21 USC 353(b)(4)(B)",
   "quote": "(B) A drug to which paragraph (1) does not apply shall be deemed to be misbranded if at any time prior to dispensing the label of the drug bears the symbol described in subparagraph (A)."
  },
  {
   "url": "https://www.govinfo.gov/content/pkg/USCODE-2024-title21/html/USCODE-2024-title21-chap9-subchapV-partA-sec353.htm",
   "edition": "United States Code, 2024 edition",
   "locator": "21 USC 353(b)(4)(A)",
   "quote": "(4)(A) A drug that is subject to paragraph (1) shall be deemed to be misbranded if at any time prior to dispensing the label of the drug fails to bear, at a minimum, the symbol \"Rx only\""
  }
 ],
 "F050": {
  "url": "https://www.ecfr.gov/api/renderer/v1/content/enhanced/current/title-45?part=164",
  "edition": "eCFR, current December 22, 2026",
  "locator": "45 CFR 164.404(b)",
  "quote": "Except as provided in § 164.412, a covered entity shall provide the notification required by paragraph (a) of this section without unreasonable delay and in no case later than 60 calendar days after discovery of a breach."
 },
 "F051": {
  "url": "https://www.ecfr.gov/api/renderer/v1/content/enhanced/current/title-45?part=164",
  "edition": "eCFR, current December 22, 2026",
  "locator": "45 CFR 164.408(c)",
  "quote": "For breaches of unsecured protected health information involving less than 500 individuals, a covered entity shall maintain a log or other documentation of such breaches and, not later than 60 days after the end of each calendar year, provide the notification required by paragraph (a) of this section for breaches discovered during the preceding calendar year"
 },
 "F052": {
  "url": "https://www.ecfr.gov/api/renderer/v1/content/enhanced/current/title-45?part=164",
  "edition": "eCFR, current December 22, 2026",
  "locator": "45 CFR 164.406(a)",
  "quote": "For a breach of unsecured protected health information involving more than 500 residents of a State or jurisdiction, a covered entity shall, following the discovery of the breach as provided in § 164.404(a)(2), notify prominent media outlets serving the State or jurisdiction."
 },
 "F053": {
  "url": "https://www.ecfr.gov/api/renderer/v1/content/enhanced/current/title-45?part=164",
  "edition": "eCFR, current December 22, 2026",
  "locator": "45 CFR 164.528(a)(1)",
  "quote": "An individual has a right to receive an accounting of disclosures of protected health information made by a covered entity in the six years prior to the date on which the accounting is requested"
 },
 "F054": {
  "url": "https://www.ecfr.gov/api/renderer/v1/content/enhanced/current/title-45?part=164",
  "edition": "eCFR, current December 22, 2026",
  "locator": "45 CFR 164.528(a)(1)(i)",
  "quote": "An individual has a right to receive an accounting of disclosures of protected health information made by a covered entity in the six years prior to the date on which the accounting is requested, except for disclosures: (i) To carry out treatment, payment and health care operations as provided in § 164.506;"
 },
 "F055": {
  "url": "https://www.ecfr.gov/api/renderer/v1/content/enhanced/current/title-45?part=164",
  "edition": "eCFR, current December 22, 2026",
  "locator": "45 CFR 164.502(b)(2)(i)",
  "quote": "(2) Minimum necessary does not apply. This requirement does not apply to: (i) Disclosures to or requests by a health care provider for treatment;"
 },
 "F057": {
  "url": "https://www.ecfr.gov/api/renderer/v1/content/enhanced/current/title-45?part=164",
  "edition": "eCFR, current December 22, 2026",
  "locator": "45 CFR 164.522(a)(1)(vi)",
  "quote": "(vi) A covered entity must agree to the request of an individual to restrict disclosure of protected health information about the individual to a health plan if: (A) The disclosure is for the purpose of carrying out payment or health care operations and is not otherwise required by law; and (B) The protected health information pertains solely to a health care item or service for which the individual, or person other than the health plan on behalf of the individual, has paid the covered entity in full."
 },
 "F058": {
  "url": "https://www.ecfr.gov/api/renderer/v1/content/enhanced/current/title-45?part=164",
  "edition": "eCFR, current December 22, 2026",
  "locator": "45 CFR 164.508(a)(3)",
  "quote": "must obtain an authorization for any use or disclosure of protected health information for marketing, except if the communication is in the form of: (A) A face-to-face communication made by a covered entity to an individual; or (B) A promotional gift of nominal value provided by the covered entity."
 },
 "F059": {
  "url": "https://www.ecfr.gov/api/renderer/v1/content/enhanced/current/title-45?part=164",
  "edition": "eCFR, current December 22, 2026",
  "locator": "45 CFR 164.526(b)(2)(i)",
  "quote": "(i) The covered entity must act on the individual's request for an amendment no later than 60 days after receipt of such a request"
 },
 "F060": {
  "url": "https://www.ecfr.gov/api/renderer/v1/content/enhanced/current/title-29?part=1910",
  "edition": "eCFR, current December 22, 2026",
  "locator": "29 CFR 1910.1030(f)(2)(i)",
  "quote": "(i) Hepatitis B vaccination shall be made available after the employee has received the training required in paragraph (g)(2)(vii)(I) and within 10 working days of initial assignment to all employees who have occupational exposure"
 },
 "F062": {
  "url": "https://www.ecfr.gov/api/renderer/v1/content/enhanced/current/title-29?part=1910",
  "edition": "eCFR, current December 22, 2026",
  "locator": "29 CFR 1910.1030(d)(2)(vii)",
  "quote": "(B) Such bending, recapping or needle removal must be accomplished through the use of a mechanical device or a one-handed technique."
 },
 "F063": {
  "url": "https://www.ecfr.gov/api/renderer/v1/content/enhanced/current/title-21?part=1306",
  "edition": "eCFR, current December 22, 2026",
  "locator": "21 CFR 1306.03",
  "quote": "(a) A prescription for a controlled substance may be issued only by an individual practitioner who is: (1) Authorized to prescribe controlled substances by the jurisdiction in which he is licensed to practice his profession and (2) Either registered or exempted from registration pursuant to §§ 1301.22(c) and 1301.23 of this chapter. (b) A prescription issued by an individual practitioner may be communicated to a pharmacist by an employee or agent of the individual practitioner."
 },
 "F064": {
  "url": "https://www.ecfr.gov/api/renderer/v1/content/enhanced/current/title-21?part=1301",
  "edition": "eCFR, current December 22, 2026",
  "locator": "21 CFR 1301.22(c)",
  "quote": "(c) An individual practitioner who is an agent or employee of a hospital or other institution may, when acting in the normal course of business or employment, administer, dispense, or prescribe controlled substances under the registration of the hospital or other institution which is registered in lieu of being registered him/herself, provided that: (1) Such dispensing, administering or prescribing is done in the usual course of his/her professional practice; (2) Such individual practitioner is authorized or permitted to do so by the jurisdiction in which he/she is practicing; (3) The hospital or other institution by whom he/she is employed has verified that the individual practitioner is so permitted to dispense, administer, or prescribe drugs within the jurisdiction; (4) Such individual practitioner is acting only within the scope of his/her employment in the hospital or institution; (5) The hospital or other institution authorizes the individual practitioner to administer, dispense or prescribe under the hospital registration and designates a specific internal code number for each individual practitioner so authorized. The code number shall consist of numbers, letters, or a combination thereof and shall be a suffix to the institution's DEA registration number, preceded by a hyphen"
 },
 "F065": {
  "url": "https://www.ecfr.gov/api/renderer/v1/content/enhanced/current/title-21?part=1300",
  "edition": "eCFR, current December 22, 2026",
  "locator": "21 CFR 1300.01(b), pharmacist",
  "quote": "Pharmacist means any pharmacist licensed by a State to dispense controlled substances, and shall include any other person (e.g., pharmacist intern) authorized by a State to dispense controlled substances under the supervision of a pharmacist licensed by such State."
 },
 "F066": {
  "url": "https://www.ecfr.gov/api/renderer/v1/content/enhanced/current/title-21?part=1306",
  "edition": "eCFR, current December 22, 2026",
  "locator": "21 CFR 1306.11(a)",
  "quote": "A paper prescription for a Schedule II controlled substance may be transmitted by the practitioner or the practitioner's agent to a pharmacy via facsimile equipment, provided that the original manually signed prescription is presented to the pharmacist for review prior to the actual dispensing of the controlled substance, except as noted in paragraph (e), (f), or (g) of this section."
 },
 "F067": {
  "url": "https://www.ecfr.gov/api/renderer/v1/content/enhanced/current/title-21?part=1306",
  "edition": "eCFR, current December 22, 2026",
  "locator": "21 CFR 1306.11(f)",
  "quote": "written for Schedule II substance for a resident of a Long Term Care Facility may be transmitted by the practitioner or the practitioner's agent to the dispensing pharmacy by facsimile. The facsimile serves as the original written prescription for purposes of this paragraph (f)"
 },
 "F068": {
  "url": "https://www.ecfr.gov/api/renderer/v1/content/enhanced/current/title-21?part=1306",
  "edition": "eCFR, current December 22, 2026",
  "locator": "21 CFR 1306.11(g)",
  "quote": "written for a Schedule II narcotic substance for a patient enrolled in a hospice care program certified and/or paid for by Medicare under Title XVIII or a hospice program which is licensed by the state may be transmitted by the practitioner or the practitioner's agent to the dispensing pharmacy by facsimile. The practitioner or the practitioner's agent will note on the prescription that the patient is a hospice patient. The facsimile serves as the original written prescription for purposes of this paragraph (g)"
 },
 "F069": {
  "url": "https://www.ecfr.gov/api/renderer/v1/content/enhanced/current/title-21?part=1306",
  "edition": "eCFR, current December 22, 2026",
  "locator": "21 CFR 1306.11(e)",
  "quote": "written for a Schedule II narcotic substance to be compounded for the direct administration to a patient by parenteral, intravenous, intramuscular, subcutaneous or intraspinal infusion may be transmitted by the practitioner or the practitioner's agent to the pharmacy by facsimile. The facsimile serves as the original written prescription for purposes of this paragraph (e)"
 },
 "F070": {
  "url": "https://www.ecfr.gov/api/renderer/v1/content/enhanced/current/title-21?part=1306",
  "edition": "eCFR, current December 22, 2026",
  "locator": "21 CFR 1306.12(b)(1)",
  "quote": "(1) An individual practitioner may issue multiple prescriptions authorizing the patient to receive a total of up to a 90-day supply of a Schedule II controlled substance provided the following conditions are met:"
 },
 "F071": [
  {
   "url": "https://www.ecfr.gov/api/renderer/v1/content/enhanced/current/title-21?part=1306",
   "edition": "eCFR, current December 22, 2026",
   "locator": "21 CFR 1306.12(b)(1)(ii)",
   "quote": "(ii) The individual practitioner provides written instructions on each prescription (other than the first prescription, if the prescribing practitioner intends for that prescription to be filled immediately) indicating the earliest date on which a pharmacy may fill each prescription;"
  },
  {
   "url": "https://www.ecfr.gov/api/renderer/v1/content/enhanced/current/title-21?part=1306",
   "edition": "eCFR, current December 22, 2026",
   "locator": "21 CFR 1306.14(e)",
   "quote": "(e) Where a prescription that has been prepared in accordance with section 1306.12(b) contains instructions from the prescribing practitioner indicating that the prescription shall not be filled until a certain date, no pharmacist may fill the prescription before that date."
  }
 ],
 "F072": {
  "url": "https://www.ecfr.gov/api/renderer/v1/content/enhanced/current/title-21?part=1306",
  "edition": "eCFR, current December 22, 2026",
  "locator": "21 CFR 1306.12(a)",
  "quote": "(a) The refilling of a prescription for a controlled substance listed in Schedule II is prohibited."
 },
 "F073": {
  "url": "https://www.ecfr.gov/api/renderer/v1/content/enhanced/current/title-21?part=1306",
  "edition": "eCFR, current December 22, 2026",
  "locator": "21 CFR 1306.11(d)(4)",
  "quote": "(4) Within 7 days after authorizing an emergency oral prescription, the prescribing individual practitioner shall cause a written prescription for the emergency quantity prescribed to be delivered to the dispensing pharmacist."
 },
 "F074": {
  "url": "https://www.ecfr.gov/api/renderer/v1/content/enhanced/current/title-21?part=1306",
  "edition": "eCFR, current December 22, 2026",
  "locator": "21 CFR 1306.11(d)(4)",
  "quote": "the prescription shall have written on its face “Authorization for Emergency Dispensing,” and the date of the oral order."
 },
 "F075": {
  "url": "https://www.ecfr.gov/api/renderer/v1/content/enhanced/current/title-21?part=1306",
  "edition": "eCFR, current December 22, 2026",
  "locator": "21 CFR 1306.11(d)(4)",
  "quote": "The pharmacist must notify the nearest office of the Administration if the prescribing individual practitioner fails to deliver a written prescription to him"
 },
 "F076": {
  "url": "https://www.ecfr.gov/api/renderer/v1/content/enhanced/current/title-21?part=290",
  "edition": "eCFR, current December 22, 2026",
  "locator": "21 CFR 290.10",
  "quote": "(a) That immediate administration of the controlled substance is necessary, for proper treatment of the intended ultimate user; and (b) That no appropriate alternative treatment is available, including administration of a drug which is not a controlled substance under schedule II of the Act, and (c) That it is not reasonably possible for the prescribing practitioner to provide a written prescription to be presented to the person dispensing the substance, prior to the dispensing."
 },
 "F077": {
  "url": "https://www.ecfr.gov/api/renderer/v1/content/enhanced/current/title-21?part=1306",
  "edition": "eCFR, current December 22, 2026",
  "locator": "21 CFR 1306.13(a)",
  "quote": "(a) The partial filling of a prescription for a controlled substance listed in Schedule II is permissible if the pharmacist is unable to supply the full quantity called for in a written or emergency oral prescription and he makes a notation of the quantity supplied on the face of the written prescription, written record of the emergency oral prescription, or in the electronic prescription record. The remaining portion of the prescription may be filled within 72 hours of the first partial filling; however, if the remaining portion is not or cannot be filled within the 72-hour period, the pharmacist shall notify the prescribing individual practitioner. No further quantity may be supplied beyond 72 hours without a new prescription."
 },
 "F078": [
  {
   "url": "https://www.ecfr.gov/api/renderer/v1/content/enhanced/current/title-21?part=1306",
   "edition": "eCFR, current December 22, 2026",
   "locator": "21 CFR 1306.13(b)(2)",
   "quote": "(2) Time limitations on filling the remaining portions of a partially filled prescription for a schedule II controlled substance. If all the conditions of paragraph (b)(1) of this section are satisfied, and the prescription is partially filled, remaining portions of a partially filled prescription for a schedule II controlled substance, if filled, must be filled not later than 30 days after the date on which the prescription is written"
  },
  {
   "url": "https://www.ecfr.gov/api/renderer/v1/content/enhanced/current/title-21?part=1306",
   "edition": "eCFR, current December 22, 2026",
   "locator": "21 CFR 1306.13(b)(1)(iii)",
   "quote": "(iii) The partial fill is requested by the patient, by one acting on behalf of the patient (parent or legal guardian of a minor patient, or caregiver of an adult patient named in a medical power of attorney), or by the practitioner who wrote the prescription;"
  }
 ],
 "F079": {
  "url": "https://www.ecfr.gov/api/renderer/v1/content/enhanced/current/title-21?part=1306",
  "edition": "eCFR, current December 22, 2026",
  "locator": "21 CFR 1306.13(c)",
  "quote": "Schedule II prescriptions for patients in a LTCF or patients with a medical diagnosis documenting a terminal illness shall be valid for a period not to exceed 60 days from the issue date"
 },
 "F080": {
  "url": "https://www.ecfr.gov/api/renderer/v1/content/enhanced/current/title-21?part=1306",
  "edition": "eCFR, current December 22, 2026",
  "locator": "21 CFR 1306.13(c)",
  "quote": "The pharmacist must record on the prescription whether the patient is “terminally ill” or an “LTCF patient.” A prescription that is partially filled and does not contain the notation “terminally ill” or “LTCF patient” shall be deemed to have been filled in violation of the Act."
 },
 "F081": {
  "url": "https://www.ecfr.gov/api/renderer/v1/content/enhanced/current/title-21?part=1306",
  "edition": "eCFR, current December 22, 2026",
  "locator": "21 CFR 1306.23",
  "quote": "The partial filling of a prescription for a controlled substance listed in Schedule III, IV, or V is permissible, provided that: (a) Each partial filling is recorded in the same manner as a refilling, (b) The total quantity dispensed in all partial fillings does not exceed the total quantity prescribed, and (c) No dispensing occurs after 6 months after the date on which the prescription was issued."
 },
 "F082": {
  "url": "https://www.ecfr.gov/api/renderer/v1/content/enhanced/current/title-21?part=1306",
  "edition": "eCFR, current December 22, 2026",
  "locator": "21 CFR 1306.22(a)",
  "quote": "(a) No prescription for a controlled substance listed in Schedule III or IV shall be filled or refilled more than six months after the date on which such prescription was issued. No prescription for a controlled substance listed in Schedule III or IV authorized to be refilled may be refilled more than five times."
 },
 "F083": {
  "url": "https://www.ecfr.gov/api/renderer/v1/content/enhanced/current/title-21?part=1306",
  "edition": "eCFR, current December 22, 2026",
  "locator": "21 CFR 1306.22(e)",
  "quote": "(e) The prescribing practitioner may authorize additional refills of Schedule III or IV controlled substances on the original prescription through an oral refill authorization transmitted to the pharmacist provided the following conditions are met: (1) The total quantity authorized, including the amount of the original prescription, does not exceed five refills nor extend beyond six months from the date of issue of the original prescription."
 },
 "F084": {
  "url": "https://www.ecfr.gov/api/renderer/v1/content/enhanced/current/title-21?part=1306",
  "edition": "eCFR, current December 22, 2026",
  "locator": "21 CFR 1306.22(e)(3)",
  "quote": "(3) The quantity of each additional refill authorized is equal to or less than the quantity authorized for the initial filling of the original prescription."
 },
 "F085": {
  "url": "https://www.ecfr.gov/api/renderer/v1/content/enhanced/current/title-21?part=1306",
  "edition": "eCFR, current December 22, 2026",
  "locator": "21 CFR 1306.22(d)",
  "quote": "(d) If the pharmacist merely initials and dates the back of the prescription or annotates the electronic prescription record, it shall be deemed that the full face amount of the prescription has been dispensed."
 },
 "F087": {
  "url": "https://www.ecfr.gov/api/renderer/v1/content/enhanced/current/title-21?part=1306",
  "edition": "eCFR, current December 22, 2026",
  "locator": "21 CFR 1306.25(a)",
  "quote": "(a) The transfer of original prescription information for a controlled substance listed in Schedule III, IV, or V for the purpose of refill dispensing is permissible between pharmacies on a one-time basis only. However, pharmacies electronically sharing a real-time, online database may transfer up to the maximum refills permitted by law and the prescriber's authorization."
 },
 "F088": {
  "url": "https://www.ecfr.gov/api/renderer/v1/content/enhanced/current/title-21?part=1306",
  "edition": "eCFR, current December 22, 2026",
  "locator": "21 CFR 1306.25(b)(2)(i)",
  "quote": "(2) The transferring pharmacist must do the following: (i) Write the word “VOID” on the face of the invalidated prescription;"
 },
 "F089": [
  {
   "url": "https://www.ecfr.gov/api/renderer/v1/content/enhanced/current/title-21?part=1306",
   "edition": "eCFR, current December 22, 2026",
   "locator": "21 CFR 1306.08(e)",
   "quote": "(e) The transfer for initial dispensing of an electronic prescription for a controlled substance in Schedule II-V is permissible between retail pharmacies, upon request from the patient, on a one-time basis only."
  },
  {
   "url": "https://www.ecfr.gov/api/renderer/v1/content/enhanced/current/title-21?part=1306",
   "edition": "eCFR, current December 22, 2026",
   "locator": "21 CFR 1306.08(g)",
   "quote": "(g) The transfer of an electronic prescription for a controlled substance in Schedule II-V for the purpose of initial dispensing is permissible only if allowable under existing State or other applicable law."
  }
 ],
 "F090": {
  "url": "https://www.ecfr.gov/api/renderer/v1/content/enhanced/current/title-21?part=1306",
  "edition": "eCFR, current December 22, 2026",
  "locator": "21 CFR 1306.08(f)(1)",
  "quote": "(f) The transfer of an electronic prescription for a controlled substance in Schedule II-V between retail pharmacies for the purpose of initial dispensing is subject to the following requirements: (1) The prescription must be transferred from one retail pharmacy to another retail pharmacy in its electronic form. At no time may an intermediary convert an electronic prescription to another form (e.g., facsimile) for transmission."
 },
 "F091": {
  "url": "https://www.ecfr.gov/api/renderer/v1/content/enhanced/current/title-21?part=1306",
  "edition": "eCFR, current December 22, 2026",
  "locator": "21 CFR 1306.08(f)(3)",
  "quote": "(f) The transfer of an electronic prescription for a controlled substance in Schedule II-V between retail pharmacies for the purpose of initial dispensing is subject to the following requirements: (1) The prescription must be transferred from one retail pharmacy to another retail pharmacy in its electronic form. At no time may an intermediary convert an electronic prescription to another form (e.g., facsimile) for transmission. (2) The contents of the prescription required by this part must not be altered during transfer between retail pharmacies. Any change to the content during transfer, including truncation or removal of data, will render the electronic prescription invalid. (3) The transfer must be communicated directly between two licensed pharmacists."
 },
 "F092": {
  "url": "https://www.ecfr.gov/api/renderer/v1/content/enhanced/current/title-21?part=1306",
  "edition": "eCFR, current December 22, 2026",
  "locator": "21 CFR 1306.04(a)",
  "quote": "The responsibility for the proper prescribing and dispensing of controlled substances is upon the prescribing practitioner, but a corresponding responsibility rests with the pharmacist who fills the prescription."
 },
 "F093": {
  "url": "https://www.ecfr.gov/api/renderer/v1/content/enhanced/current/title-21?part=1306",
  "edition": "eCFR, current December 22, 2026",
  "locator": "21 CFR 1306.04(b)",
  "quote": "(b) A prescription may not be issued in order for an individual practitioner to obtain controlled substances for supplying the individual practitioner for the purpose of general dispensing to patients."
 },
 "F094": [
  {
   "url": "https://www.ecfr.gov/api/renderer/v1/content/enhanced/current/title-21?part=1306",
   "edition": "eCFR, current December 22, 2026",
   "locator": "21 CFR 1306.07(a)",
   "quote": "(a) A practitioner may administer or dispense directly (but not prescribe) a narcotic drug in Schedule II to a narcotic dependent person for the purpose of maintenance or detoxification treatment if the practitioner meets both of the following conditions: (1) The practitioner is separately registered with DEA as an opioid treatment program."
  },
  {
   "url": "https://www.ecfr.gov/api/renderer/v1/content/enhanced/current/title-21?part=1308",
   "edition": "eCFR, current December 22, 2026",
   "locator": "21 CFR 1308.12(c)",
   "quote": "§ 1308.12 Schedule II. (a) Schedule II shall consist of the drugs and other substances, by whatever official name, common or usual name, chemical name, or brand name designated, listed in this section."
  },
  {
   "url": "https://www.ecfr.gov/api/renderer/v1/content/enhanced/current/title-21?part=1308",
   "edition": "eCFR, current December 22, 2026",
   "locator": "21 CFR 1308.12(c)",
   "quote": "(14) Metazocine 9240 (15) Methadone"
  }
 ],
 "F095": {
  "url": "https://www.ecfr.gov/api/renderer/v1/content/enhanced/current/title-21?part=1306",
  "edition": "eCFR, current December 22, 2026",
  "locator": "21 CFR 1306.07(b)",
  "quote": "(b) Nothing in this section shall prohibit a practitioner, who is not specifically registered to conduct a narcotic treatment program, from dispensing (but not prescribing) narcotic drugs, in accordance with applicable Federal, State, and local laws relating to controlled substances, to one person or for one person's use at one time for the purpose of initiating maintenance treatment or detoxification treatment (or both). Not more than a three-day supply of such medication may be dispensed to the person or for the person's use at one time while arrangements are being made for referral for treatment. Such emergency treatment may not be renewed or extended."
 },
 "F096": [
  {
   "url": "https://www.ecfr.gov/api/renderer/v1/content/enhanced/current/title-21?part=1306",
   "edition": "eCFR, current December 22, 2026",
   "locator": "21 CFR 1306.04(c)",
   "quote": "(c) A prescription may be issued by a practitioner for a controlled substance in Schedule III, IV, or V for use in detoxification treatment or maintenance treatment."
  },
  {
   "url": "https://www.ecfr.gov/api/renderer/v1/content/enhanced/current/title-21?part=1308",
   "edition": "eCFR, current December 22, 2026",
   "locator": "21 CFR 1308.13(e)(2)",
   "quote": "(2) Any material, compound, mixture, or preparation containing any of the following narcotic drugs or their salts, as set forth below: (i) Buprenorphine"
  }
 ],
 "F098": {
  "url": "https://www.ecfr.gov/api/renderer/v1/content/enhanced/current/title-21?part=1306",
  "edition": "eCFR, current December 22, 2026",
  "locator": "21 CFR 1306.05(c)",
  "quote": "(c) Where a prescription is for gamma-hydroxybutyric acid, the practitioner shall note on the face of the prescription the medical need of the patient for the prescription."
 },
 "F099": {
  "url": "https://www.ecfr.gov/api/renderer/v1/content/enhanced/current/title-21?part=1306",
  "edition": "eCFR, current December 22, 2026",
  "locator": "21 CFR 1306.05(a)",
  "quote": "(a) All prescriptions for controlled substances shall be dated as of, and signed on, the day when issued"
 },
 "F100": {
  "url": "https://www.ecfr.gov/api/renderer/v1/content/enhanced/current/title-21?part=1306",
  "edition": "eCFR, current December 22, 2026",
  "locator": "21 CFR 1306.05(d)",
  "quote": "A computer-generated prescription that is printed out or faxed by the practitioner must be manually signed."
 },
 "F101": {
  "url": "https://www.ecfr.gov/api/renderer/v1/content/enhanced/current/title-21?part=290",
  "edition": "eCFR, current December 22, 2026",
  "locator": "21 CFR 290.5",
  "quote": "The label of any drug listed as a “controlled substance” in schedule II, III, or IV of the Federal Controlled Substances Act shall, when dispensed to or for a patient, contain the following warning: “Caution: Federal law prohibits the transfer of this drug to any person other than the patient for whom it was prescribed.”"
 },
 "F102": {
  "url": "https://www.ecfr.gov/api/renderer/v1/content/enhanced/current/title-21?part=1306",
  "edition": "eCFR, current December 22, 2026",
  "locator": "21 CFR 1306.14(c)(1)",
  "quote": "(c) The requirements of paragraph (a) of this section do not apply when a controlled substance listed in Schedule II is prescribed for administration to an ultimate user who is institutionalized: Provided, That: (1) Not more than 7-day supply of the controlled substance listed in Schedule II is dispensed at one time;"
 },
 "F103": [
  {
   "url": "https://www.ecfr.gov/api/renderer/v1/content/enhanced/current/title-21?part=208",
   "edition": "eCFR, current December 22, 2026",
   "locator": "21 CFR 208.1(a)",
   "quote": "This part shall apply to new prescriptions and refill prescriptions."
  },
  {
   "url": "https://www.ecfr.gov/api/renderer/v1/content/enhanced/current/title-21?part=208",
   "edition": "eCFR, current December 22, 2026",
   "locator": "21 CFR 208.24(e)",
   "quote": "(e) Each authorized dispenser of a prescription drug product for which a Medication Guide is required under this part shall, when the product is dispensed to a patient (or to a patient's agent), provide a Medication Guide directly to each patient (or to the patient's agent) unless an exemption applies under § 208.26."
  }
 ],
 "F104": {
  "url": "https://www.ecfr.gov/api/renderer/v1/content/enhanced/current/title-21?part=208",
  "edition": "eCFR, current December 22, 2026",
  "locator": "21 CFR 208.26(b)",
  "quote": "(b) If the licensed practitioner who prescribes a drug product subject to this part determines that it is not in a particular patient's best interest to receive a Medication Guide because of significant concerns about the effect of a Medication Guide, the licensed practitioner may direct that the Medication Guide not be provided to the particular patient. However, the authorized dispenser of a prescription drug product subject to this part shall provide a Medication Guide to any patient who requests information when the drug product is dispensed regardless of any such direction by the licensed practitioner."
 },
 "F105": {
  "url": "https://www.ecfr.gov/api/renderer/v1/content/enhanced/current/title-21?part=310",
  "edition": "eCFR, current December 22, 2026",
  "locator": "21 CFR 310.501(b)(2)",
  "quote": "(2) Patient package inserts for oral contraceptives dispensed in acute-care hospitals or long-term care facilities will be considered to have been provided in accordance with this section if provided to the patient before administration of the first oral contraceptive and every 30 days thereafter, as long as the therapy continues."
 },
 "F106": [
  {
   "url": "https://www.ecfr.gov/api/renderer/v1/content/enhanced/current/title-21?part=209",
   "edition": "eCFR, current December 22, 2026",
   "locator": "21 CFR 209.11",
   "quote": "The side effects statement must be distributed with new and refill prescriptions. (b) An authorized dispenser or pharmacy must choose one or more of the following options to distribute the side effects statement: (1) Distribute the side effects statement on a sticker attached to the unit package, vial, or container of the drug product; (2) Distribute the side effects statement on a preprinted pharmacy prescription vial cap; (3) Distribute the side effects statement on a separate sheet of paper;"
  },
  {
   "url": "https://www.ecfr.gov/api/renderer/v1/content/enhanced/current/title-21?part=209",
   "edition": "eCFR, current December 22, 2026",
   "locator": "21 CFR 209.10(a)",
   "quote": "The side effects statement provided with each prescription drug product approved under section 505 of the act must read: “Call your doctor for medical advice about side effects. You may report side effects to FDA at 1-800-FDA-1088.”"
  }
 ],
 "F107": {
  "url": "https://www.govinfo.gov/content/pkg/USCODE-2024-title15/html/USCODE-2024-title15-chap39A-sec1473.htm",
  "edition": "United States Code, 2024 edition",
  "locator": "15 USC 1473(b)",
  "quote": "(b) Noncomplying packages for substances dispensed pursuant to orders of medical practitioners In the case of a household substance which is subject to such a standard and which is dispensed pursuant to an order of physician, dentist, or other licensed medical practitioner authorized to prescribe, such substance may be dispensed in noncomplying packages only when directed in such order or when requested by the purchaser."
 },
 "F108": {
  "url": "https://www.ecfr.gov/api/renderer/v1/content/enhanced/current/title-16?part=1700",
  "edition": "eCFR, current December 22, 2026",
  "locator": "16 CFR 1700.14(a)(10)(i)",
  "quote": "(10) Prescription drugs. Any drug for human use that is in a dosage form intended for oral administration and that is required by Federal law to be dispensed only by or upon an oral or written prescription of a practitioner licensed by law to administer such drug shall be packaged in accordance with the provisions of § 1700.15 (a), (b), and (c), except for the following: (i) Sublingual dosage forms of nitroglycerin."
 },
 "F109": {
  "url": "https://www.ecfr.gov/api/renderer/v1/content/enhanced/current/title-16?part=1700",
  "edition": "eCFR, current December 22, 2026",
  "locator": "16 CFR 1700.14(a)(10)(x)",
  "quote": "(x) Prednisone in tablet form, when dispensed in packages containing no more than 105 mg. of the drug"
 },
 "F112": {
  "url": "https://www.govinfo.gov/content/pkg/USCODE-2024-title42/html/USCODE-2024-title42-chap7-subchapXIX-sec1396r-8.htm",
  "edition": "United States Code, 2024 edition",
  "locator": "42 USC 1396r-8(g)(2)(A)(ii)(I)",
  "quote": "(I) The pharmacist must offer to discuss with each individual receiving benefits under this subchapter or caregiver of such individual (in person, whenever practicable, or through access to a telephone service which is toll-free for long-distance calls) who presents a prescription"
 },
 "F114": {
  "url": "https://www.ecfr.gov/api/renderer/v1/content/enhanced/current/title-42?part=483",
  "edition": "eCFR, current December 22, 2026",
  "locator": "42 CFR 483.45(c)(1)",
  "quote": "(1) The drug regimen of each resident must be reviewed at least once a month by a licensed pharmacist."
 },
 "F115": {
  "url": "https://www.ecfr.gov/api/renderer/v1/content/enhanced/current/title-42?part=483",
  "edition": "eCFR, current December 22, 2026",
  "locator": "42 CFR 483.45(c)(4)",
  "quote": "(4) The pharmacist must report any irregularities to the attending physician and the facility's medical director and director of nursing, and these reports must be acted upon."
 },
 "F116": {
  "url": "https://www.govinfo.gov/content/pkg/USCODE-2024-title42/html/USCODE-2024-title42-chap6A-subchapII-partF-subpart1-sec262.htm",
  "edition": "United States Code, 2024 edition",
  "locator": "42 USC 262(i)(3)",
  "quote": "(3) The term \"interchangeable\" or \"interchangeability\", in reference to a biological product that is shown to meet the standards described in subsection (k)(4), means that the biological product may be substituted for the reference product without the intervention of the health care provider who prescribed the reference product."
 },
 "F117": {
  "url": "https://www.ecfr.gov/api/renderer/v1/content/enhanced/current/title-21?part=314",
  "edition": "eCFR, current December 22, 2026",
  "locator": "21 CFR 314.3(b), therapeutic equivalents",
  "quote": "Therapeutic equivalents are approved drug products that are pharmaceutical equivalents for which bioequivalence has been demonstrated, and that can be expected to have the same clinical effect and safety profile when administered to patients under the conditions specified in the labeling."
 },
 "F118": [
  {
   "url": "https://www.ecfr.gov/api/renderer/v1/content/enhanced/current/title-21?part=314",
   "edition": "eCFR, current December 22, 2026",
   "locator": "21 CFR 314.3(b), pharmaceutical alternatives",
   "quote": "Pharmaceutical alternatives are drug products that contain the identical therapeutic moiety, or its precursor, but not necessarily in the same amount or dosage form or as the same salt or ester."
  },
  {
   "url": "https://www.ecfr.gov/api/renderer/v1/content/enhanced/current/title-21?part=314",
   "edition": "eCFR, current December 22, 2026",
   "locator": "21 CFR 314.3(b), pharmaceutical equivalents",
   "quote": "Pharmaceutical equivalents are drug products in identical dosage forms and route(s) of administration that contain identical amounts of the identical active drug ingredient, i.e., the same salt or ester of the same therapeutic moiety"
  }
 ],
 "F119": {
  "url": "https://www.ecfr.gov/api/renderer/v1/content/enhanced/current/title-21?part=314",
  "edition": "eCFR, current December 22, 2026",
  "locator": "21 CFR 314.3(b), pharmaceutical equivalents",
  "quote": "Pharmaceutical equivalents are drug products in identical dosage forms and route(s) of administration that contain identical amounts of the identical active drug ingredient, i.e., the same salt or ester of the same therapeutic moiety, or, in the case of modified-release dosage forms that require a reservoir or overage or such forms as prefilled syringes where residual volume may vary, that deliver identical amounts of the active drug ingredient over the identical dosing period; do not necessarily contain the same inactive ingredients;"
 },
 "F121": {
  "url": "https://www.govinfo.gov/content/pkg/USCODE-2024-title42/html/USCODE-2024-title42-chap6A-subchapXIX-part2-subpartc-sec300aa-25.htm",
  "edition": "United States Code, 2024 edition",
  "locator": "42 USC 300aa-25(a)",
  "quote": "Each health care provider who administers a vaccine set forth in the Vaccine Injury Table to any person shall record, or ensure that there is recorded, in such person's permanent medical record (or in a permanent office log or file to which a legal representative shall have access upon request) with respect to each such vaccine— (1) the date of administration of the vaccine, (2) the vaccine manufacturer and lot number of the vaccine, (3) the name and address and, if appropriate, the title of the health care provider administering the vaccine"
 },
 "F123": {
  "url": "https://www.ecfr.gov/api/renderer/v1/content/enhanced/current/title-21?part=1306",
  "edition": "eCFR, current December 22, 2026",
  "locator": "21 CFR 1306.51(b)(4)",
  "quote": "The pharmacist shall verify the identity of the patient prior to filling a controlled substance prescription issued under the authority of this section. The pharmacist shall verify the identity of the patient with a state or Federal Government-issued photographic identification card or other form of identification."
 },
 "F125": {
  "url": "https://www.ecfr.gov/api/renderer/v1/content/enhanced/current/title-21?part=1304",
  "edition": "eCFR, current December 22, 2026",
  "locator": "21 CFR 1304.11(c)",
  "quote": "(c) Biennial inventory date. After the initial inventory is taken, the registrant shall take a new inventory of all stocks of controlled substances on hand at least every two years."
 },
 "F126": {
  "url": "https://www.ecfr.gov/api/renderer/v1/content/enhanced/current/title-21?part=1304",
  "edition": "eCFR, current December 22, 2026",
  "locator": "21 CFR 1304.11(b)",
  "quote": "In the event a person commences business with no controlled substances on hand, he/she shall record this fact as the initial inventory."
 },
 "F127": {
  "url": "https://www.ecfr.gov/api/renderer/v1/content/enhanced/current/title-21?part=1304",
  "edition": "eCFR, current December 22, 2026",
  "locator": "21 CFR 1304.11(d)",
  "quote": "On the effective date of a rule by the Administrator pursuant to §§ 1308.45, 1308.46, or 1308.47 of this chapter adding a substance to any schedule of controlled substances, which substance was, immediately prior to that date, not listed on any such schedule, every registrant required to keep records who possesses that substance shall take an inventory of all stocks of the substance on hand."
 },
 "F128": {
  "url": "https://www.ecfr.gov/api/renderer/v1/content/enhanced/current/title-21?part=1304",
  "edition": "eCFR, current December 22, 2026",
  "locator": "21 CFR 1304.11(e)(6)(ii)",
  "quote": "the dispenser or researcher shall do as follows: (i) If the substance is listed in Schedules I or II, make an exact count or measure of the contents; or (ii) If the substance is listed in Schedule III, IV, or V, make an estimated count or measure of the contents, unless the container holds more than 1,000 tablets or capsules in which case he/she must make an exact count of the contents."
 },
 "F129": {
  "url": "https://www.ecfr.gov/api/renderer/v1/content/enhanced/current/title-21?part=1304",
  "edition": "eCFR, current December 22, 2026",
  "locator": "21 CFR 1304.11(a)",
  "quote": "The inventory may be taken either as of opening of business or as of the close of business on the inventory date and it shall be indicated on the inventory."
 },
 "F130": {
  "url": "https://www.ecfr.gov/api/renderer/v1/content/enhanced/current/title-21?part=1304",
  "edition": "eCFR, current December 22, 2026",
  "locator": "21 CFR 1304.21(a)",
  "quote": "except that no registrant shall be required to maintain a perpetual inventory."
 },
 "F131": {
  "url": "https://www.ecfr.gov/api/renderer/v1/content/enhanced/current/title-21?part=1304",
  "edition": "eCFR, current December 22, 2026",
  "locator": "21 CFR 1304.04(a)",
  "quote": "every inventory and other record required to be kept under this part must be kept by the registrant and be available for inspection and copying by authorized employees of the Administration, for at least 2 years from the date of such inventory or record."
 },
 "F132": {
  "url": "https://www.ecfr.gov/api/renderer/v1/content/enhanced/current/title-21?part=1304",
  "edition": "eCFR, current December 22, 2026",
  "locator": "21 CFR 1304.04(h)(2)",
  "quote": "(2) Paper prescriptions for Schedule II controlled substances shall be maintained at the registered location in a separate prescription file."
 },
 "F133": {
  "url": "https://www.ecfr.gov/api/renderer/v1/content/enhanced/current/title-21?part=1304",
  "edition": "eCFR, current December 22, 2026",
  "locator": "21 CFR 1304.04(h)(4)",
  "quote": "Prescriptions will be deemed readily retrievable if, at the time they are initially filed, the face of the prescription is stamped in red ink in the lower right corner with the letter “C” no less than 1 inch high and filed either in the prescription file for controlled substances listed in Schedules I and II or in the usual consecutively numbered prescription file for noncontrolled substances. However, if a pharmacy employs a computer application for prescriptions that permits identification by prescription number and retrieval of original documents by prescriber name, patient's name, drug dispensed, and date filled, then the requirement to mark the hard copy prescription with a red “C” is waived."
 },
 "F134": {
  "url": "https://www.ecfr.gov/api/renderer/v1/content/enhanced/current/title-21?part=1304",
  "edition": "eCFR, current December 22, 2026",
  "locator": "21 CFR 1304.04(b)(1)",
  "quote": "(1) The records to be maintained at the central record location shall not include executed order forms and inventories, which shall be maintained at each registered location."
 },
 "F136": {
  "url": "https://www.ecfr.gov/api/renderer/v1/content/enhanced/current/title-21?part=1304",
  "edition": "eCFR, current December 22, 2026",
  "locator": "21 CFR 1304.04(h)(3)",
  "quote": "(3) Inventories and records of Schedules III, IV, and V controlled substances shall be maintained either separately from all other records of the pharmacy or in such form that the information required is readily retrievable from ordinary business records of the pharmacy."
 },
 "F137": {
  "url": "https://www.ecfr.gov/api/renderer/v1/content/enhanced/current/title-21?part=1305",
  "edition": "eCFR, current December 22, 2026",
  "locator": "21 CFR 1305.13(b)",
  "quote": "No DEA Form 222 is valid more than 60 days after its execution by the purchaser"
 },
 "F138": {
  "url": "https://www.ecfr.gov/api/renderer/v1/content/enhanced/current/title-21?part=1305",
  "edition": "eCFR, current December 22, 2026",
  "locator": "21 CFR 1305.13(a)",
  "quote": "(a) A purchaser must make a copy of the original DEA Form 222 for its records and then submit the original to the supplier."
 },
 "F139": [
  {
   "url": "https://www.ecfr.gov/api/renderer/v1/content/enhanced/current/title-21?part=1305",
   "edition": "eCFR, current December 22, 2026",
   "locator": "21 CFR 1305.15",
   "quote": "(2) The order shows any alteration, erasure, or change of any description."
  },
  {
   "url": "https://www.ecfr.gov/api/renderer/v1/content/enhanced/current/title-21?part=1305",
   "edition": "eCFR, current December 22, 2026",
   "locator": "21 CFR 1305.15(d)",
   "quote": "A defective DEA Form 222 may not be corrected; it must be replaced by a new DEA Form 222 for the order to be filled."
  }
 ],
 "F140": {
  "url": "https://www.ecfr.gov/api/renderer/v1/content/enhanced/current/title-21?part=1305",
  "edition": "eCFR, current December 22, 2026",
  "locator": "21 CFR 1305.05(d)",
  "quote": "(d) A power of attorney must be executed by: (1) The registrant, if an individual; a partner of the registrant, if a partnership; or an officer of the registrant, if a corporation, corporate division, association, trust or other entity; (2) The person to whom the power of attorney is being granted; and (3) Two witnesses."
 },
 "F142": {
  "url": "https://www.ecfr.gov/api/renderer/v1/content/enhanced/current/title-21?part=1305",
  "edition": "eCFR, current December 22, 2026",
  "locator": "21 CFR 1305.16(a)",
  "quote": "(a) If a purchaser ascertains that an unfilled DEA Form 222 has been lost, the purchaser must execute another and attach a statement containing the order form number and date of the lost form, and stating that the goods covered by the first DEA Form 222 were not received through loss of that DEA Form 222."
 },
 "F143": {
  "url": "https://www.ecfr.gov/api/renderer/v1/content/enhanced/current/title-21?part=1305",
  "edition": "eCFR, current December 22, 2026",
  "locator": "21 CFR 1305.16(b)",
  "quote": "(b) Whenever any used or unused DEA Forms 222 are stolen or lost (other than in the course of transmission) by any purchaser or supplier, the purchaser or supplier must immediately upon discovery of the theft or loss, report the theft or loss to the Special Agent in Charge of the Drug Enforcement Administration in the Divisional Office responsible for the area in which the registrant is located, stating the serial number of each form stolen or lost."
 },
 "F144": [
  {
   "url": "https://www.ecfr.gov/api/renderer/v1/content/enhanced/current/title-21?part=1305",
   "edition": "eCFR, current December 22, 2026",
   "locator": "21 CFR 1305.12(b)",
   "quote": "(b) Only one item may be entered on each numbered line."
  },
  {
   "url": "https://www.ecfr.gov/api/renderer/v1/content/enhanced/current/title-21?part=1305",
   "edition": "eCFR, current December 22, 2026",
   "locator": "21 CFR 1305.12(c)",
   "quote": "Only one supplier may be listed on any form."
  }
 ],
 "F145": {
  "url": "https://www.ecfr.gov/api/renderer/v1/content/enhanced/current/title-21?part=1305",
  "edition": "eCFR, current December 22, 2026",
  "locator": "21 CFR 1305.21(c)",
  "quote": "(c) An electronic order may include controlled substances that are not in schedules I and II and non-controlled substances."
 },
 "F146": {
  "url": "https://www.ecfr.gov/api/renderer/v1/content/enhanced/current/title-21?part=1301",
  "edition": "eCFR, current December 22, 2026",
  "locator": "21 CFR 1301.13(d)",
  "quote": "(d) At the time a retail pharmacy, hospital/clinic, practitioner, emergency medical services agency or teaching institution is first registered, that business activity shall be assigned to one of twelve groups, which correspond to the months of the year. The expiration date of the registrations of all registrants within any group will be the last day of the month designated for that group. In assigning any of the above business activities to a group, the Administration may select a group the expiration date of which is not less than 28 months nor more than 39 months from the date such business activity was registered. After the initial registration period, the registration expires 36 months from the initial expiration date."
 },
 "F147": {
  "url": "https://www.ecfr.gov/api/renderer/v1/content/enhanced/current/title-21?part=1307",
  "edition": "eCFR, current December 22, 2026",
  "locator": "21 CFR 1307.11(a)(1)(iv)",
  "quote": "(iv) The total number of dosage units of all controlled substances distributed by the practitioner pursuant to this section and § 1301.25 of this chapter during each calendar year in which the practitioner is registered to dispense does not exceed 5 percent of the total number of dosage units of all controlled substances distributed and dispensed by the practitioner during the same calendar year."
 },
 "F148": [
  {
   "url": "https://www.ecfr.gov/api/renderer/v1/content/enhanced/current/title-21?part=1307",
   "edition": "eCFR, current December 22, 2026",
   "locator": "21 CFR 1307.11(a)(1)(iii)",
   "quote": "(iii) If the substance is listed in Schedule I or II, an order form is used as required in part 1305 of this chapter;"
  },
  {
   "url": "https://www.ecfr.gov/api/renderer/v1/content/enhanced/current/title-21?part=1305",
   "edition": "eCFR, current December 22, 2026",
   "locator": "21 CFR 1305.03",
   "quote": "Either a DEA Form 222 or its electronic equivalent as set forth in subpart C of this part and Part 1311 of this chapter is required for each distribution of a Schedule I or II controlled substance except for the following:"
  }
 ],
 "F149": {
  "url": "https://www.ecfr.gov/api/renderer/v1/content/enhanced/current/title-21?part=1301",
  "edition": "eCFR, current December 22, 2026",
  "locator": "21 CFR 1301.52(d)",
  "quote": "(d) Any registrant desiring to discontinue business activities altogether or with respect to controlled substance (by transferring such business activities to another person) shall submit in person or by registered or certified mail, return receipt requested, to the Special Agent in Charge in his/her area, at least 14 days in advance of the date of the proposed transfer (unless the Special Agent in Charge waives this time limitation in individual instances), the following information:"
 },
 "F150": {
  "url": "https://www.ecfr.gov/api/renderer/v1/content/enhanced/current/title-21?part=1301",
  "edition": "eCFR, current December 22, 2026",
  "locator": "21 CFR 1301.12(a)",
  "quote": "(a) A separate registration is required for each principal place of business or professional practice at one general physical location where controlled substances are manufactured, distributed, imported, exported, or dispensed by a person."
 },
 "F152": {
  "url": "https://www.ecfr.gov/api/renderer/v1/content/enhanced/current/title-21?part=1301",
  "edition": "eCFR, current December 22, 2026",
  "locator": "21 CFR 1301.76(b)",
  "quote": "(b) The registrant shall notify the Field Division Office of the Administration in his area, in writing, of the theft or significant loss of any controlled substances within one business day of discovery of such loss or theft."
 },
 "F153": {
  "url": "https://www.ecfr.gov/api/renderer/v1/content/enhanced/current/title-21?part=1301",
  "edition": "eCFR, current December 22, 2026",
  "locator": "21 CFR 1301.76(b)",
  "quote": "(b) The registrant shall notify the Field Division Office of the Administration in his area, in writing, of the theft or significant loss of any controlled substances within one business day of discovery of such loss or theft. The registrant must also file a complete and accurate DEA Form 106 with the Administration through DEA's Diversion Control Division secure network application within 45 days after discovery of the theft or loss."
 },
 "F154": {
  "url": "https://www.ecfr.gov/api/renderer/v1/content/enhanced/current/title-21?part=1301",
  "edition": "eCFR, current December 22, 2026",
  "locator": "21 CFR 1301.74(c)",
  "quote": "the supplier is responsible for reporting all in-transit losses of controlled substances by their agent or the common or contract carrier selected pursuant to paragraph (e) of this section, within one business day of discovery of such theft or loss."
 },
 "F155": [
  {
   "url": "https://www.ecfr.gov/api/renderer/v1/content/enhanced/current/title-21?part=1304",
   "edition": "eCFR, current December 22, 2026",
   "locator": "21 CFR 1304.21(e)",
   "quote": "any registered person that destroys a controlled substance pursuant to § 1317.95(d), or causes the destruction of a controlled substance pursuant to § 1317.95(c), shall maintain a record of destruction on a DEA Form 41. The records shall be complete and accurate, and include the name and signature of the two employees who witnessed the destruction."
  },
  {
   "url": "https://www.ecfr.gov/api/renderer/v1/content/enhanced/current/title-21?part=1317",
   "edition": "eCFR, current December 22, 2026",
   "locator": "21 CFR 1317.95(d)(2)",
   "quote": "(2) Two employees of the registrant shall personally witness the destruction of the controlled substance until it is rendered non-retrievable."
  }
 ],
 "F156": {
  "url": "https://www.ecfr.gov/api/renderer/v1/content/enhanced/current/title-21?part=1304",
  "edition": "eCFR, current December 22, 2026",
  "locator": "21 CFR 1304.21(e)",
  "quote": "Except, destruction of a controlled substance dispensed by a practitioner for immediate administration at the practitioner's registered location, when the substance is not fully exhausted (e.g., some of the substance remains in a vial, tube, or syringe after administration but cannot or may not be further utilized), shall be properly recorded in accordance with § 1304.22(c), and such record need not be maintained on a DEA Form 41."
 },
 "F157": {
  "url": "https://www.ecfr.gov/api/renderer/v1/content/enhanced/current/title-21?part=1317",
  "edition": "eCFR, current December 22, 2026",
  "locator": "21 CFR 1317.10(b)",
  "quote": "(b) Each registrant that delivers a controlled substance in Schedule I or II for the purpose of return or recall shall use an order form in the manner described in part 1305 of this chapter."
 },
 "F158": {
  "url": "https://www.ecfr.gov/api/renderer/v1/content/enhanced/current/title-21?part=1317",
  "edition": "eCFR, current December 22, 2026",
  "locator": "21 CFR 1317.40(a)",
  "quote": "hospitals/clinics with an on-site pharmacy, and retail pharmacies that desire to be collectors shall modify their registration to obtain authorization to be a collector in accordance with § 1301.51 of this chapter."
 },
 "F159": {
  "url": "https://www.ecfr.gov/api/renderer/v1/content/enhanced/current/title-21?part=1317",
  "edition": "eCFR, current December 22, 2026",
  "locator": "21 CFR 1317.75(c)",
  "quote": "Once a substance has been deposited into a collection receptacle, the substance shall not be counted, sorted, inventoried, or otherwise individually handled."
 },
 "F160": {
  "url": "https://www.ecfr.gov/api/renderer/v1/content/enhanced/current/title-21?part=1317",
  "edition": "eCFR, current December 22, 2026",
  "locator": "21 CFR 1317.75(c)",
  "quote": "Collectors shall only allow ultimate users and other authorized non-registrant persons in lawful possession of a controlled substance in Schedule II, III, IV, or V to deposit such substances in a collection receptacle at a registered location. Collectors shall not permit an ultimate user to transfer such substance to any person for any reason."
 },
 "F161": {
  "url": "https://www.ecfr.gov/api/renderer/v1/content/enhanced/current/title-21?part=1317",
  "edition": "eCFR, current December 22, 2026",
  "locator": "21 CFR 1317.80(a)",
  "quote": "When disposing of such controlled substances by transferring those substances into a collection receptacle, such disposal shall occur immediately, but no longer than three business days after the discontinuation of use by the ultimate user."
 },
 "F163": {
  "url": "https://www.ecfr.gov/api/renderer/v1/content/enhanced/current/title-21?part=1316",
  "edition": "eCFR, current December 22, 2026",
  "locator": "21 CFR 1316.08(b)(6)",
  "quote": "(6) That he may withdraw his consent at any time during the course of inspection."
 },
 "F164": {
  "url": "https://www.ecfr.gov/api/renderer/v1/content/enhanced/current/title-21?part=7",
  "edition": "eCFR, current December 22, 2026",
  "locator": "21 CFR 7.3(m)",
  "quote": "(m) Recall classification means the numerical designation, i.e., I, II, or III, assigned by the Food and Drug Administration to a particular product recall to indicate the relative degree of health hazard presented by the product being recalled."
 },
 "F165": {
  "url": "https://www.govinfo.gov/content/pkg/USCODE-2024-title21/html/USCODE-2024-title21-chap9-subchapIII-sec333.htm",
  "edition": "United States Code, 2024 edition",
  "locator": "21 USC 333(a)",
  "quote": "(1) Any person who violates a provision of section 331 of this title shall be imprisoned for not more than one year or fined not more than $1,000, or both. (2) Notwithstanding the provisions of paragraph (1) of this section,1 if any person commits such a violation after a conviction of him under this section has become final, or commits such a violation with the intent to defraud or mislead, such person shall be imprisoned for not more than three years"
 },
 "F168": {
  "url": "https://www.govinfo.gov/content/pkg/USCODE-2024-title42/html/USCODE-2024-title42-chap6A-subchapXIX-part2-subparta-sec300aa-11.htm",
  "edition": "United States Code, 2024 edition",
  "locator": "42 USC 300aa-11(a)(2)(A)",
  "quote": "(2)(A) No person may bring a civil action for damages in an amount greater than $1,000 or in an unspecified amount against a vaccine administrator or manufacturer in a State or Federal court for damages arising from a vaccine-related injury or death associated with the administration of a vaccine after October 1, 1988, and no such court may award damages in an amount greater than $1,000 in a civil action for damages for such a vaccine-related injury or death, unless a petition has been filed, in accordance with section 300aa–16 of this title, for compensation under the Program for such injury or death"
 },
 "F170": {
  "url": "https://www.ecfr.gov/api/renderer/v1/content/enhanced/current/title-21?part=1311",
  "edition": "eCFR, current December 22, 2026",
  "locator": "21 CFR 1311.200(h)",
  "quote": "(h) When a pharmacist receives a paper or oral prescription that indicates that it was originally transmitted electronically to another pharmacy, the pharmacist must check with that pharmacy to determine whether the prescription was received and dispensed."
 },
 "F171": {
  "url": "https://www.ecfr.gov/api/renderer/v1/content/enhanced/current/title-21?part=1311",
  "edition": "eCFR, current December 22, 2026",
  "locator": "21 CFR 1311.215(c)",
  "quote": "(c) The pharmacy must determine whether any identified auditable event represents a security incident that compromised or could have compromised the integrity of the prescription records. Any such incidents must be reported to the pharmacy application service provider, if applicable, and the Administration within one business day."
 },
 "F174": {
  "url": "https://www.ecfr.gov/api/renderer/v1/content/enhanced/current/title-21?part=1306",
  "edition": "eCFR, current December 22, 2026",
  "locator": "21 CFR 1306.08(d)",
  "quote": "(d) If the content of any of the information required under § 1306.05 for a controlled substance prescription is altered during the transmission, the prescription is deemed to be invalid and the pharmacy may not dispense the controlled substance."
 },
 "F175": {
  "url": "https://www.ecfr.gov/api/renderer/v1/content/enhanced/current/title-42?part=423",
  "edition": "eCFR, current December 22, 2026",
  "locator": "42 CFR 423.160(a)(3)(ii)",
  "quote": "(ii) Electronic transmission of prescriptions or prescription-related information by means of computer-generated facsimile is only permitted in instances of temporary/transient transmission failure and communication problems that would preclude the use of the NCPDP SCRIPT standard adopted by this section."
 },
 "F176": {
  "url": "https://www.ecfr.gov/api/renderer/v1/content/enhanced/current/title-21?part=1306",
  "edition": "eCFR, current December 22, 2026",
  "locator": "21 CFR 1306.22(f)(3)",
  "quote": "This printout of the day's controlled substance prescription order refill data must be provided to each pharmacy using such a computerized application within 72 hours of the date on which the refill was dispensed."
 },
 "F177": {
  "url": "https://www.ecfr.gov/api/renderer/v1/content/enhanced/current/title-21?part=1306",
  "edition": "eCFR, current December 22, 2026",
  "locator": "21 CFR 1306.22(f)(3)",
  "quote": "In lieu of such a printout, the pharmacy shall maintain a bound log book, or separate file, in which each individual pharmacist involved in such dispensing shall sign a statement (in the manner previously described) each day, attesting to the fact that the refill information entered into the computer that day has been reviewed by him and is correct as shown."
 },
 "F178": {
  "url": "https://www.ecfr.gov/api/renderer/v1/content/enhanced/current/title-21?part=1306",
  "edition": "eCFR, current December 22, 2026",
  "locator": "21 CFR 1306.27(a)(1)",
  "quote": "(a) Prescriptions for controlled substances listed in Schedule III, IV or V may be transmitted electronically from a retail pharmacy to a central fill pharmacy including via facsimile. The retail pharmacy transmitting the prescription information must: (1) Write the word “CENTRAL FILL” on the face of the original prescription"
 },
 "F179": {
  "url": "https://www.ecfr.gov/api/renderer/v1/content/enhanced/current/title-21?part=1306",
  "edition": "eCFR, current December 22, 2026",
  "locator": "21 CFR 1306.11(d)(5)",
  "quote": "(5) Central fill pharmacies shall not be authorized under this paragraph to prepare prescriptions for a controlled substance listed in Schedule II upon receiving an oral authorization from a retail pharmacist or an individual practitioner."
 },
 "F180": {
  "url": "https://www.ecfr.gov/api/renderer/v1/content/enhanced/current/title-21?part=1306",
  "edition": "eCFR, current December 22, 2026",
  "locator": "21 CFR 1306.24(b)",
  "quote": "(a) The pharmacist filling a prescription for a controlled substance listed in Schedule III, IV, or V shall affix to the package a label showing the pharmacy name and address, the serial number and date of initial filling, the name of the patient, the name of the practitioner issuing the prescription, and directions for use and cautionary statements, if any, contained in such prescription as required by law. (b) If the prescription is filled at a central fill pharmacy, the central fill pharmacy shall affix to the package a label showing the retail pharmacy name and address and a unique identifier, (i.e. the central fill pharmacy's DEA registration number) indicating that the prescription was filled at the central fill pharmacy"
 },
 "F181": {
  "url": "https://www.ecfr.gov/api/renderer/v1/content/enhanced/current/title-21?part=1300",
  "edition": "eCFR, current December 22, 2026",
  "locator": "21 CFR 1300.01(b), central fill pharmacy",
  "quote": "Such central fill pharmacy shall be deemed “authorized” to fill prescriptions on behalf of a retail pharmacy only if the retail pharmacy and central fill pharmacy have a contractual relationship providing for such activities or share a common owner."
 },
 "F182": {
  "url": "https://www.ecfr.gov/api/renderer/v1/content/enhanced/current/title-21?part=1301",
  "edition": "eCFR, current December 22, 2026",
  "locator": "21 CFR 1301.27(b)",
  "quote": "(b) Retail pharmacies installing and operating automated dispensing systems at long term care facilities must maintain a separate registration at the location of each long term care facility at which automated dispensing systems are located."
 },
 "F183": {
  "url": "https://www.ecfr.gov/api/renderer/v1/content/enhanced/current/title-21?part=1314",
  "edition": "eCFR, current December 22, 2026",
  "locator": "21 CFR 1314.20(a)",
  "quote": "(a) Without regard to the number of transactions, a regulated seller (including a mobile retail vendor) may not in a single calendar day sell any purchaser more than 3.6 grams of ephedrine base, 3.6 grams of pseudoephedrine base"
 },
 "F184": {
  "url": "https://www.govinfo.gov/content/pkg/USCODE-2024-title21/html/USCODE-2024-title21-chap13-subchapI-partD-sec844.htm",
  "edition": "United States Code, 2024 edition",
  "locator": "21 USC 844(a)",
  "quote": "It shall be unlawful for any person to knowingly or intentionally purchase at retail during a 30 day period more than 9 grams of ephedrine base, pseudoephedrine base, or phenylpropanolamine base in a scheduled listed chemical product"
 },
 "F185": {
  "url": "https://www.ecfr.gov/api/renderer/v1/content/enhanced/current/title-21?part=1314",
  "edition": "eCFR, current December 22, 2026",
  "locator": "21 CFR 1314.30(e)",
  "quote": "(e) The regulated seller must maintain each entry in the written or electronic logbook for not fewer than two years after the date on which the entry is made."
 },
 "F186": {
  "url": "https://www.ecfr.gov/api/renderer/v1/content/enhanced/current/title-21?part=1314",
  "edition": "eCFR, current December 22, 2026",
  "locator": "21 CFR 1314.30(a)",
  "quote": "(a) Except for purchase by an individual of a single sales package containing not more than 60 milligrams of pseudoephedrine, the regulated seller must maintain, in accordance with criteria issued by the Administrator, a written or electronic list of each scheduled listed chemical product sale that identifies the products by name, the quantity sold, the names and addresses of the purchasers, and the dates and times of the sales (referred to as the “logbook”)."
 },
 "F187": {
  "url": "https://www.ecfr.gov/api/renderer/v1/content/enhanced/current/title-21?part=1314",
  "edition": "eCFR, current December 22, 2026",
  "locator": "21 CFR 1314.40(b)",
  "quote": "After the initial certification period, the regulated seller must update the self-certifications annually."
 },
 "F188": {
  "url": "https://www.ecfr.gov/api/renderer/v1/content/enhanced/current/title-21?part=1314",
  "edition": "eCFR, current December 22, 2026",
  "locator": "21 CFR 1314.40(c)",
  "quote": "(c) The regulated seller must provide a separate certification for each place of business at which the regulated seller sells scheduled listed chemical products at retail."
 },
 "F189": [
  {
   "url": "https://www.ecfr.gov/api/renderer/v1/content/enhanced/current/title-21?part=1314",
   "edition": "eCFR, current December 22, 2026",
   "locator": "21 CFR 1314.15(c)",
   "quote": "(c) Written reports of losses must be filed within 15 days after the regulated person becomes aware of the circumstances of the event."
  },
  {
   "url": "https://www.ecfr.gov/api/renderer/v1/content/enhanced/current/title-21?part=1314",
   "edition": "eCFR, current December 22, 2026",
   "locator": "21 CFR 1314.15(a)",
   "quote": "(a) Each regulated person must report to the Special Agent in Charge of the DEA Divisional Office for the area in which the regulated person making the report is located, any unusual or excessive loss or disappearance of a scheduled listed chemical product under the control of the regulated person."
  }
 ],
 "F190": {
  "url": "https://www.ecfr.gov/api/renderer/v1/content/enhanced/current/title-21?part=1314",
  "edition": "eCFR, current December 22, 2026",
  "locator": "21 CFR 1314.25(b)",
  "quote": "(b) The regulated seller must place the product so that customers do not have direct access to the product before the sale is made (in this paragraph referred to as “behind-the-counter” placement). For purposes of this paragraph, a behind-the-counter placement of a product includes circumstances in which the product is stored in a locked cabinet that is located in an area of the facility where customers do have direct access."
 },
 "F192": {
  "url": "https://www.ecfr.gov/api/renderer/v1/content/enhanced/current/title-21?part=1306",
  "edition": "eCFR, current December 22, 2026",
  "locator": "21 CFR 1306.26(b)",
  "quote": "(b) Not more than 240 cc. (8 ounces) of any such controlled substance containing opium, nor more than 120 cc. (4 ounces) of any other such controlled substance nor more than 48 dosage units of any such controlled substance containing opium, nor more than 24 dosage units of any other such controlled substance may be dispensed at retail to the same purchaser in any given 48-hour period;"
 },
 "F193": {
  "url": "https://www.ecfr.gov/api/renderer/v1/content/enhanced/current/title-21?part=1306",
  "edition": "eCFR, current December 22, 2026",
  "locator": "21 CFR 1306.26(a)",
  "quote": "(a) Such dispensing is made only by a pharmacist (as defined in part 1300 of this chapter), and not by a nonpharmacist employee even if under the supervision of a pharmacist (although after the pharmacist has fulfilled his professional and legal responsibilities set forth in this section, the actual cash, credit transaction, or delivery, may be completed by a nonpharmacist);"
 },
 "F194": {
  "url": "https://www.ecfr.gov/api/renderer/v1/content/enhanced/current/title-21?part=1306",
  "edition": "eCFR, current December 22, 2026",
  "locator": "21 CFR 1306.26(e)",
  "quote": "(e) A bound record book for dispensing of controlled substances under this section is maintained by the pharmacist, which book shall contain the name and address of the purchaser, the name and quantity of controlled substance purchased, the date of each purchase, and the name or initials of the pharmacist who dispensed the substance to the purchaser"
 },
 "F195": {
  "url": "https://www.ecfr.gov/api/renderer/v1/content/enhanced/current/title-21?part=1308",
  "edition": "eCFR, current December 22, 2026",
  "locator": "21 CFR 1308.13(e)(1)(ii)",
  "quote": "(ii) Not more than 1.8 grams of codeine per 100 milliliters or not more than 90 milligrams per dosage unit, with one or more active, nonnarcotic ingredients in recognized therapeutic amounts"
 },
 "F196": {
  "url": "https://www.ecfr.gov/api/renderer/v1/content/enhanced/current/title-21?part=1308",
  "edition": "eCFR, current December 22, 2026",
  "locator": "21 CFR 1308.15(c)(1)",
  "quote": "(c) Narcotic drugs containing non-narcotic active medicinal ingredients. Any compound, mixture, or preparation containing any of the following narcotic drugs, or their salts calculated as the free anhydrous base or alkaloid, in limited quantities as set forth below, which shall include one or more non-narcotic active medicinal ingredients in sufficient proportion to confer upon the compound, mixture, or preparation valuable medicinal qualities other than those possessed by narcotic drugs alone: (1) Not more than 200 milligrams of codeine per 100 milliliters or per 100 grams."
 },
 "F197": [
  {
   "url": "https://www.ecfr.gov/api/renderer/v1/content/enhanced/current/title-21?part=1308",
   "edition": "eCFR, current December 22, 2026",
   "locator": "21 CFR 1308.13(c)(6)",
   "quote": "§ 1308.13 Schedule III. (a) Schedule III shall consist of the drugs and other substances, by whatever official name, common or usual name, chemical name, or brand name designated, listed in this section."
  },
  {
   "url": "https://www.ecfr.gov/api/renderer/v1/content/enhanced/current/title-21?part=1308",
   "edition": "eCFR, current December 22, 2026",
   "locator": "21 CFR 1308.13(c)(6)",
   "quote": "(6) Any drug product containing gamma hydroxybutyric acid, including its salts, isomers, and salts of isomers, for which an application is approved under section 505 of the Federal Food, Drug, and Cosmetic Act"
  }
 ],
 "F198": {
  "url": "https://www.ecfr.gov/api/renderer/v1/content/enhanced/current/title-21?part=1301",
  "edition": "eCFR, current December 22, 2026",
  "locator": "21 CFR 1301.75(b)",
  "quote": "(b) Controlled substances listed in Schedules II, III, IV, and V shall be stored in a securely locked, substantially constructed cabinet. However, pharmacies and institutional practitioners may disperse such substances throughout the stock of noncontrolled substances in such a manner as to obstruct the theft or diversion of the controlled substances."
 },
 "F201": [
  {
   "url": "https://www.govinfo.gov/content/pkg/USCODE-2024-title21/html/USCODE-2024-title21-chap9-subchapV-partA-sec353.htm",
   "edition": "United States Code, 2024 edition",
   "locator": "21 USC 353(d)(3)(A)",
   "quote": "(A) Drug samples may only be distributed— (i) to practitioners licensed to prescribe such drugs if they make a written request for the drug samples, or (ii) at the written request of such a licensed practitioner, to pharmacies of hospitals or other health care entities."
  },
  {
   "url": "https://www.ecfr.gov/api/renderer/v1/content/enhanced/current/title-21?part=203",
   "edition": "eCFR, current December 22, 2026",
   "locator": "21 CFR 203.3(q)",
   "quote": "Health care entity means any person that provides diagnostic, medical, surgical, or dental treatment, or chronic or rehabilitative care, but does not include any retail pharmacy"
  }
 ],
 "F203": {
  "url": "https://www.ecfr.gov/api/renderer/v1/content/enhanced/current/title-40?part=266",
  "edition": "eCFR, current December 22, 2026",
  "locator": "40 CFR 266.502(f)(1)",
  "quote": "(1) A healthcare facility may accumulate non-creditable hazardous waste pharmaceuticals on site for one year or less without a permit or having interim status."
 },
 "F204": {
  "url": "https://www.ecfr.gov/api/renderer/v1/content/enhanced/current/title-40?part=266",
  "edition": "eCFR, current December 22, 2026",
  "locator": "40 CFR 266.500, potentially creditable",
  "quote": "Potentially creditable hazardous waste pharmaceutical means a prescription hazardous waste pharmaceutical that has a reasonable expectation to receive manufacturer credit and is— (1) In original manufacturer packaging (except pharmaceuticals that were subject to a recall); (2) Undispensed; and (3) Unexpired or less than one year past expiration date."
 },
 "F205": [
  {
   "url": "https://www.ecfr.gov/api/renderer/v1/content/enhanced/current/title-21?part=1308",
   "edition": "eCFR, current December 22, 2026",
   "locator": "21 CFR 1308.12(f)(2)",
   "quote": "§ 1308.12 Schedule II. (a) Schedule II shall consist of the drugs and other substances, by whatever official name, common or usual name, chemical name, or brand name designated, listed in this section."
  },
  {
   "url": "https://www.ecfr.gov/api/renderer/v1/content/enhanced/current/title-21?part=1308",
   "edition": "eCFR, current December 22, 2026",
   "locator": "21 CFR 1308.12(f)(2)",
   "quote": "(2) Dronabinol [(-)-delta-9-trans tetrahydrocannabinol] in an oral solution in a drug product approved for marketing by the U.S. Food and Drug Administration (7365)"
  },
  {
   "url": "https://www.ecfr.gov/api/renderer/v1/content/enhanced/current/title-21?part=1308",
   "edition": "eCFR, current December 22, 2026",
   "locator": "21 CFR 1308.13(g)(1)",
   "quote": "§ 1308.13 Schedule III. (a) Schedule III shall consist of the drugs and other substances, by whatever official name, common or usual name, chemical name, or brand name designated, listed in this section."
  },
  {
   "url": "https://www.ecfr.gov/api/renderer/v1/content/enhanced/current/title-21?part=1308",
   "edition": "eCFR, current December 22, 2026",
   "locator": "21 CFR 1308.13(g)(1)",
   "quote": "(1) Dronabinol (synthetic) in sesame oil and encapsulated in a soft gelatin capsule in a U.S. Food and Drug Administration approved product"
  }
 ]
}

TOPICS = {
 "F001": "pharmacy compounding law",
 "F002": "pharmacy compounding law",
 "F003": "pharmacy compounding law",
 "F004": "pharmacy compounding law",
 "F005": "pharmacy compounding law",
 "F006": "pharmacy compounding law",
 "F007": "pharmacy compounding law",
 "F008": "pharmacy compounding law",
 "F009": "pharmacy compounding law",
 "F010": "sterile compounding",
 "F011": "sterile compounding",
 "F012": "sterile compounding",
 "F013": "sterile compounding",
 "F014": "sterile compounding",
 "F015": "sterile compounding",
 "F016": "sterile compounding",
 "F018": "sterile compounding",
 "F019": "sterile compounding",
 "F020": "sterile compounding",
 "F021": "sterile compounding",
 "F023": "nonsterile compounding",
 "F024": "nonsterile compounding",
 "F025": "nonsterile compounding",
 "F026": "nonsterile compounding",
 "F027": "nonsterile compounding",
 "F028": "nonsterile compounding",
 "F029": "hazardous drug handling",
 "F030": "hazardous drug handling",
 "F031": "hazardous drug handling",
 "F032": "hazardous drug handling",
 "F033": "hazardous drug handling",
 "F034": "hazardous drug handling",
 "F035": "supply chain security",
 "F036": "supply chain security",
 "F037": "supply chain security",
 "F038": "supply chain security",
 "F039": "supply chain security",
 "F040": "supply chain security",
 "F041": "supply chain security",
 "F042": "adulteration, misbranding and recalls",
 "F043": "adulteration, misbranding and recalls",
 "F044": "adulteration, misbranding and recalls",
 "F045": "adulteration, misbranding and recalls",
 "F046": "adulteration, misbranding and recalls",
 "F047": "adulteration, misbranding and recalls",
 "F049": "adulteration, misbranding and recalls",
 "F050": "health information privacy",
 "F051": "health information privacy",
 "F052": "health information privacy",
 "F053": "health information privacy",
 "F054": "health information privacy",
 "F055": "health information privacy",
 "F057": "health information privacy",
 "F058": "health information privacy",
 "F059": "health information privacy",
 "F060": "worker safety",
 "F062": "worker safety",
 "F063": "authority and personnel",
 "F064": "authority and personnel",
 "F065": "authority and personnel",
 "F066": "Schedule II prescriptions",
 "F067": "Schedule II prescriptions",
 "F068": "Schedule II prescriptions",
 "F069": "Schedule II prescriptions",
 "F070": "Schedule II prescriptions",
 "F071": "Schedule II prescriptions",
 "F072": "Schedule II prescriptions",
 "F073": "emergency oral prescriptions",
 "F074": "emergency oral prescriptions",
 "F075": "emergency oral prescriptions",
 "F076": "emergency oral prescriptions",
 "F077": "partial fills",
 "F078": "partial fills",
 "F079": "partial fills",
 "F080": "partial fills",
 "F081": "partial fills",
 "F082": "refills",
 "F083": "refills",
 "F084": "refills",
 "F085": "refills",
 "F087": "prescription transfers",
 "F088": "prescription transfers",
 "F089": "prescription transfers",
 "F090": "prescription transfers",
 "F091": "prescription transfers",
 "F092": "validity and treatment of opioid use disorder",
 "F093": "validity and treatment of opioid use disorder",
 "F094": "validity and treatment of opioid use disorder",
 "F095": "validity and treatment of opioid use disorder",
 "F096": "validity and treatment of opioid use disorder",
 "F098": "validity and treatment of opioid use disorder",
 "F099": "validity and treatment of opioid use disorder",
 "F100": "validity and treatment of opioid use disorder",
 "F101": "labels and patient information",
 "F102": "labels and patient information",
 "F103": "labels and patient information",
 "F104": "labels and patient information",
 "F105": "labels and patient information",
 "F106": "labels and patient information",
 "F107": "child-resistant packaging",
 "F108": "child-resistant packaging",
 "F109": "child-resistant packaging",
 "F112": "drug review and counseling",
 "F114": "drug review and counseling",
 "F115": "drug review and counseling",
 "F116": "drug product selection",
 "F117": "drug product selection",
 "F118": "drug product selection",
 "F119": "drug product selection",
 "F121": "vaccines and monitoring programs",
 "F123": "vaccines and monitoring programs",
 "F125": "controlled substance inventory",
 "F126": "controlled substance inventory",
 "F127": "controlled substance inventory",
 "F128": "controlled substance inventory",
 "F129": "controlled substance inventory",
 "F130": "controlled substance inventory",
 "F131": "controlled substance records",
 "F132": "controlled substance records",
 "F133": "controlled substance records",
 "F134": "controlled substance records",
 "F136": "controlled substance records",
 "F137": "order forms and power of attorney",
 "F138": "order forms and power of attorney",
 "F139": "order forms and power of attorney",
 "F140": "order forms and power of attorney",
 "F142": "order forms and power of attorney",
 "F143": "order forms and power of attorney",
 "F144": "order forms and power of attorney",
 "F145": "order forms and power of attorney",
 "F146": "DEA registration",
 "F147": "DEA registration",
 "F148": "DEA registration",
 "F149": "DEA registration",
 "F150": "DEA registration",
 "F152": "theft and loss",
 "F153": "theft and loss",
 "F154": "theft and loss",
 "F155": "disposal of controlled substances",
 "F156": "disposal of controlled substances",
 "F157": "disposal of controlled substances",
 "F158": "disposal of controlled substances",
 "F159": "disposal of controlled substances",
 "F160": "disposal of controlled substances",
 "F161": "disposal of controlled substances",
 "F163": "regulators and inspections",
 "F164": "regulators and inspections",
 "F165": "liability",
 "F168": "liability",
 "F170": "electronic prescriptions",
 "F171": "electronic prescriptions",
 "F174": "electronic prescriptions",
 "F175": "electronic prescriptions",
 "F176": "refill records and shared services",
 "F177": "refill records and shared services",
 "F178": "refill records and shared services",
 "F179": "refill records and shared services",
 "F180": "refill records and shared services",
 "F181": "refill records and shared services",
 "F182": "refill records and shared services",
 "F183": "pseudoephedrine sales",
 "F184": "pseudoephedrine sales",
 "F185": "pseudoephedrine sales",
 "F186": "pseudoephedrine sales",
 "F187": "pseudoephedrine sales",
 "F188": "pseudoephedrine sales",
 "F189": "pseudoephedrine sales",
 "F190": "pseudoephedrine sales",
 "F192": "nonprescription controlled substances",
 "F193": "nonprescription controlled substances",
 "F194": "nonprescription controlled substances",
 "F195": "schedules",
 "F196": "schedules",
 "F197": "schedules",
 "F198": "storage, security and samples",
 "F201": "storage, security and samples",
 "F203": "pharmaceutical waste",
 "F204": "pharmaceutical waste",
 "F205": "Schedule II prescriptions"
}
