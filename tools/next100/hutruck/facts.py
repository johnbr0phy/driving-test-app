"""Fact sheet for hutruck (C kategória, KAV), in Hungarian like the bank. Source tags: sources.md.

Segments: TRA közlekedési szabályok; MOT motor, hűtés, kenés, üzemanyag; FEK fék, vezetéstámogató
rendszerek, gumiabroncs; RAK rakomány, méretek, tömegek; IDO vezetési és pihenőidő, menetíró, hétvégi
korlátozás; MUN munkavédelem, tűzvédelem, veszélyes áru. Electrics, drivetrain and steering have no
readable source and no facts. F001 to F087 read 2026-12-07; F100 on read 2026-12-12 (from the sources
named in sources.md, third and fourth runs).
"""
K = "KRESZ 2026-04-11 "
M = "6/1990 KöHÉM 2026-11-28 "
O = "OTSZ 2025-09-23 "
E = "561/2006/EK "
S = "SZTE Járműtechnikai alapismeretek 2019 "
A = "Autótechnika 2008/4 Knorr-Bremse EBS 5 "
A6 = "Autótechnika 2006/6 Légfékrendszer "
T = "165/2014/EU "
W = "190/2008. Korm. r. "
V = "Mvt. (1993. évi XCIII. tv.) "
D = "2002/15/EK, EUR-Lex összefoglaló "
FACTS = [
    ("F001", "TRA", "number", "A 3500 kg-ot meghaladó megengedett legnagyobb össztömegű tehergépkocsi autópályán legfeljebb 80 km/h sebességgel haladhat.", K + "26. § (1)"),
    ("F002", "TRA", "number", "A 3500 kg feletti tehergépkocsi lakott területen kívül, autóúton is, legfeljebb 70 km/h sebességgel haladhat.", K + "26. § (1)"),
    ("F003", "TRA", "number", "Hólánccal felszerelt gépjárművel legfeljebb 50 km/h sebességgel szabad haladni.", K + "26. § (1)"),
    ("F004", "TRA", "number", "Elromlott járművet vontatva legfeljebb 40 km/h sebességgel szabad haladni.", K + "26. § (1)"),
    ("F005", "TRA", "number", "Túlméretes vagy túlsúlyos jármű, ha az útvonalengedély mást nem mond, legfeljebb 30 km/h sebességgel haladhat.", K + "51. §"),
    ("F006", "TRA", "condition", "Irányonként két forgalmi sávos autópályán és autóúton 6 és 22 óra között tilos előzni a 7500 kg-ot meghaladó megengedett legnagyobb össztömegű tehergépkocsival.", K + "37. § (6)"),
    ("F007", "TRA", "condition", "Lakott területen kívül a 3500 kg-nál nagyobb tömegű vagy 7 méternél hosszabb járműnek akkora távolságot kell tartania, hogy elé egy előző személygépkocsi biztonságosan besorolhasson.", K + "27. § (2)"),
    ("F008", "TRA", "rule", "Az autópályás előzési tilalom ideje alatt a tilalom alá eső járművek között egy másik, ilyen tilalom alá eső járműszerelvény besorolásához kell helyet hagyni.", K + "37. § (7)"),
    ("F009", "TRA", "rule", "Irányonként kettőnél több forgalmi sávos úton tehergépkocsival a jobbról második sávban szabad haladni, a harmadik és további belső sávba csak személygépkocsi és motorkerékpár hajthat.", K + "36. § (3)"),
    ("F010", "TRA", "number", "Autópályára csak olyan gépjármű hajthat, amely sík úton legalább 60 km/h sebességre képes.", K + "37. § (1)"),
    ("F011", "TRA", "number", "Tehergépkocsival kijelölt gyalogosátkelőhely előtt 15 méteren belül tilos megállni, személygépkocsinál ez 5 méter.", K + "40. § (5) e)"),
    ("F012", "TRA", "number", "Vasúti átjáróban és a sínektől számított 30 méteren belül tilos megállni.", K + "40. § (5) g)"),
    ("F013", "TRA", "number", "Egyirányú út bal szélén akkor szabad megállni, ha a jármű mellett legalább 5,5 méter széles hely marad.", K + "40. § (2)"),
    ("F014", "TRA", "condition", "A folyamatos fel- vagy lerakodás idejére való egy helyben tartózkodás 5 percnél hosszabb ideig is megállásnak számít, nem várakozásnak.", K + "1. függelék III. d)"),
    ("F016", "TRA", "condition", "A 7,5 tonnánál nagyobb megengedett legnagyobb össztömegű tehergépkocsi lakott területen kívül főszabályként csak autópályán, autóúton és főútvonalon közlekedhet.", K + "48. § (14)"),
    ("F017", "TRA", "sign", "A Tehergépkocsival előzni tilos tábla a 3500 kg-ot meghaladó megengedett legnagyobb össztömegű tehergépkocsikra vonatkozik, ha a táblán nincs más súlyhatár.", K + "14. § (1) g)"),
    ("F018", "TRA", "sign", "A Tehergépkocsival előzni tilos tábla hatálya alatt is szabad kerékpárt, kétkerekű motorkerékpárt és állati erővel vont járművet előzni.", K + "14. § (1) g)"),
    ("F019", "TRA", "sign", "A Súlykorlátozás táblánál a jármű tényleges össztömege számít, nem a megengedett legnagyobb össztömege.", K + "14. § (1) l)"),
    ("F020", "TRA", "sign", "A Tehergépkocsival behajtani tilos tábla súlyhatárát a megengedett legnagyobb össztömeggel kell összevetni, ezért üresen sem szabad behajtani a határ felett.", K + "14. § (1) r)"),
    ("F022", "TRA", "condition", "Lakó-pihenő övezetbe áruszállításra legfeljebb 3500 kg megengedett legnagyobb össztömegű tehergépkocsival szabad behajtani.", K + "39/A. § (1) b)"),
    ("F023", "TRA", "number", "Vasúti átjárón megállás nélkül, legalább 5 km/h átlagsebességgel kell áthaladni.", K + "39. § (2)"),
    ("F024", "TRA", "condition", "A 3500 kg-nál nagyobb megengedett legnagyobb össztömegű elromlott járművet csak húzó- és nyomóerőt is felvevő merev rúddal szabad vontatni, akkor is, ha jó a fékje.", K + "57. §"),
    ("F025", "TRA", "number", "Működő üzemi fékű elromlott gépjárművet olyan jármű vontathat, amelynek tényleges össztömege legalább a vontatott jármű össztömegének fele.", K + "57. §"),
    ("F026", "TRA", "condition", "Hibás üzemi fékű járművet csak olyan jármű vontathat, amelynek tényleges össztömege legalább akkora, mint a vontatotté.", K + "57. §"),
    ("F027", "TRA", "condition", "Hibás kormányszerkezetű járművet csak megemelve szabad vontatni.", K + "57. §"),
    ("F028", "TRA", "number", "A 3 méternél hosszabb vontatórudat vagy vontatókötelet feltűnő módon meg kell jelölni.", K + "57. §"),
    ("F029", "IDO", "number", "Menet közben meghibásodott menetíróval a telephelyre való első visszatérésig, de legfeljebb 24 óráig szabad továbbközlekedni.", K + "56. §"),
    ("F030", "MUN", "number", "Veszélyes anyagot szállító járművek között menet közben legalább 50 méter távolságot kell tartani.", K + "52. §"),
    ("F031", "MUN", "condition", "Veszélyes anyagot szállító járművel lakott területen csak az erre kijelölt helyen szabad várakozni.", K + "52. §"),
    ("F040", "RAK", "number", "A rakomány magassága a járművel együtt legfeljebb 4 méter lehet.", K + "47. § (2)"),
    ("F041", "RAK", "number", "Nyitott rakfelületű jármű rakománya hátra legfeljebb 2 méterre, de legfeljebb a rakfelület hosszának feléig nyúlhat túl.", K + "47. § (5)"),
    ("F042", "RAK", "condition", "Nyitott rakfelületű jármű rakománya előre legfeljebb a jármű elejéig nyúlhat.", K + "47. § (5)"),
    ("F043", "RAK", "condition", "Ha a jármű pótkocsit vontat, a vontató rakománya hátul nem nyúlhat túl a rakfelületen.", K + "47. § (5)"),
    ("F044", "RAK", "number", "Oldalra túlnyúló rakománnyal a jármű együttes szélessége legfeljebb 2,5 méter lehet.", K + "47. § (5)"),
    ("F045", "RAK", "number", "A túlnyúló rakományt legalább 40 x 40 cm-es piros vagy piros-fehér csíkos zászlóval vagy táblával kell megjelölni.", K + "47. § (6)"),
    ("F046", "RAK", "condition", "Éjszaka a hátra túlnyúló rakományt piros fényű lámpával és piros fényvisszaverővel is jelölni kell.", K + "47. § (6)"),
    ("F047", "RAK", "number", "Az oldalra túlnyúló rakomány lámpája elhagyható, ha a rakomány széle legfeljebb 40 cm-re van a jármű azonos oldali helyzetjelző lámpájától.", K + "47. § (6)"),
    ("F048", "RAK", "number", "A rakományrögzítésnek menetirányban a rakomány súlyának 0,8-szeresével egyenlő erőt kell kibírnia.", M + "82/A. § (2)"),
    ("F049", "RAK", "number", "A rakományrögzítésnek oldalirányban és hátrafelé a rakomány súlyának 0,5-szeresével egyenlő erőt kell kibírnia.", M + "82/A. § (2)"),
    ("F050", "RAK", "rule", "Csúszásgátló alátét vagy csúszásmentes rakfelület önmagában nem elég a rakomány rögzítéséhez.", M + "82/A. § (8)"),
    ("F051", "RAK", "number", "Kéttengelyes tehergépkocsi kormányzott tengelyére a tényleges össztömeg legalább 25%-ának kell jutnia.", M + "33. § (2)"),
    ("F052", "RAK", "number", "Három- vagy többtengelyes tehergépkocsi kormányzott tengelyére a tényleges össztömeg legalább 20%-ának kell jutnia.", M + "33. § (2)"),
    ("F053", "RAK", "number", "Fúvott gumiabroncsú jármű egyedülálló hajtott tengelyének terhelése általában legfeljebb 11,5 tonna.", M + "7. §"),
    ("F054", "RAK", "number", "Fúvott gumiabroncsú jármű egyedülálló nem hajtott tengelyének terhelése legfeljebb 10 tonna.", M + "7. §"),
    ("F055", "RAK", "number", "Kéttengelyes tehergépkocsi megengedett legnagyobb össztömege a hazai és nemzetközi forgalomban is használható általános határ szerint 18 tonna.", M + "6. §"),
    ("F056", "RAK", "number", "Tehergépkocsi rakfelületén utazó személyek tömegét fejenként 68 kg-mal kell számolni.", K + "46. §"),
    ("F058", "IDO", "number", "A napi vezetési idő 9 óra, hetente legfeljebb két alkalommal emelhető 10 órára.", E + "6. cikk (1)"),
    ("F059", "IDO", "number", "A heti vezetési idő legfeljebb 56 óra lehet.", E + "6. cikk (2)"),
    ("F060", "IDO", "number", "Két egymást követő hét összes vezetési ideje legfeljebb 90 óra lehet.", E + "6. cikk (3)"),
    ("F061", "IDO", "number", "Négy és fél óra vezetés után legalább 45 perc szünetet kell tartani, ha nem kezdődik pihenőidő.", E + "7. cikk"),
    ("F062", "IDO", "sequence", "A megosztott 45 perces szünet első része legalább 15, a második legalább 30 perc, fordított sorrendben nem érvényes.", E + "7. cikk"),
    ("F063", "IDO", "number", "A megosztott rendszeres napi pihenőidő egy legalább 3 órás, majd egy legalább 9 órás részből áll.", E + "4. cikk g)"),
    ("F064", "IDO", "number", "Két heti pihenőidő között legfeljebb három csökkentett napi pihenőidő tartható.", E + "8. cikk (4)"),
    ("F065", "IDO", "condition", "A rendszeres, legalább 45 órás heti pihenőidőt nem szabad a járműben tölteni.", E + "8. cikk (8)"),
    ("F070", "MUN", "number", "A 3500 kg feletti, legfeljebb 12 000 kg megengedett legnagyobb össztömegű tehergépkocsin egy darab legalább 6 kg-os porral oltó készülék kell.", M + "107. § (1)"),
    ("F071", "MUN", "number", "A 12 000 kg feletti tehergépkocsin egy legalább 12 kg-os vagy két legalább 6 kg-os porral oltó készülék kell.", M + "107. § (1)"),
    ("F080", "FEK", "number", "A 0,75 méternél nagyobb átmérőjű tehergépkocsi-gumiabroncs mintázatának legalább 3 mm mélynek kell lennie.", M + "36. § (4)"),
    ("F081", "FEK", "number", "A 3500 kg feletti járművön legalább egy darab kerékkitámasztó éket kell tartani.", M + "104. §"),
    ("F084", "FEK", "rule", "Ha a tehergépkocsi tengelyein eltérő szerkezetű abroncsok vannak, a radiál abroncsokat a hátsó tengelyre kell szerelni.", M + "36. §"),
    # --- MOT: motor, hűtés, kenés, üzemanyag ---
    ("F103", "MOT", "rule", "A dízel üzemanyag-ellátó rendszerben az ülepítő választja le a gázolajból a vizet.", S + "41–42. o."),
    ("F105", "MOT", "rule", "A turbófeltöltőt a kipufogógáz hajtja, és a beszívott levegőt sűrítve több levegőt juttat a hengerekbe.", S + "52–53. o."),
    ("F107", "MOT", "rule", "Hideg motornál a termosztát zárva tartja a hűtő felé vezető utat, így a motor hamar eléri az üzemi hőmérsékletét.", S + "54–56. o."),
    # --- FEK: elektronikus fékrendszer ---
    ("F121", "FEK", "rule", "Az ASR a motor nyomatékának csökkentésével és a kipörgő kerék fékezésével akadályozza a kerékkipörgést.", A + "32–34. o."),
    ("F123", "FEK", "rule", "A terhelésfüggő fékerő-szabályozás a tengelyterheléssel arányos fékerőt ad, ezért üres járművön kisebb a tengely fékereje.", A + "32–34. o."),
    # --- IDO: menetíró, hétvégi korlátozás, munkaidő, pihenőidő ---
    ("F131", "IDO", "number", "A járművezetői kártya legfeljebb öt évig érvényes.", T + "26. cikk (6)"),
    ("F132", "IDO", "rule", "A járművezetőnek egyszerre csak egy érvényes vezetői kártyája lehet, csak a sajátját használhatja, sérült vagy lejárt kártyát nem.", T + "27. cikk (2)"),
    ("F134", "IDO", "condition", "A hétvégi és ünnepnapi forgalomkorlátozás a 7,5 tonnát meghaladó megengedett legnagyobb össztömegű tehergépkocsikra és járműszerelvényekre vonatkozik.", W + "1. §"),
    ("F135", "IDO", "number", "Szeptember 1. és június 30. között a korlátozás a vasárnapot vagy ünnepnapot megelőző nap 22 órájától a vasárnap vagy ünnepnap 22 órájáig tart.", W + "2. §"),
    ("F136", "IDO", "number", "Július 1. és augusztus 31. között a korlátozás a munkaszüneti szombat 15 órájától vasárnap 22 óráig tart.", W + "2. §"),
    ("F137", "IDO", "condition", "A hétvégi korlátozás nem vonatkozik az élő állatot, a friss tejet és tejterméket szállító járműre, és ezek üres visszafutására sem.", W + "5. §"),
    ("F138", "IDO", "condition", "A hétvégi korlátozás alól mentes a kombinált fuvarozásban részt vevő jármű.", W + "5. §"),
    ("F141", "IDO", "number", "A rendszeres napi pihenőidő legalább 11 óra, a csökkentett napi pihenőidő legalább 9, de kevesebb mint 11 óra.", E + "4. cikk g)"),
    ("F142", "IDO", "number", "A rendszeres heti pihenőidő legalább 45 óra, a csökkentett heti pihenőidő legalább 24 óra.", E + "4. cikk h)"),
    ("F143", "IDO", "number", "A heti pihenőidőt legkésőbb az előző heti pihenőidő végétől számított hat 24 órás időszak végén meg kell kezdeni.", E + "8. cikk (6)"),
    ("F144", "IDO", "number", "Az új napi pihenőidőt az előző napi vagy heti pihenőidő végétől számított 24 órán belül le kell tölteni.", E + "8. cikk (2)"),
    # --- MUN: munkavédelem ---
    # --- added 2026-12-12, fourth run ---
    ("F032", "TRA", "sign", "Ha a Járműszerelvénnyel behajtani tilos táblán súlyhatár van, a tilalom arra a szerelvényre vonatkozik, amelyben bármelyik pótkocsi megengedett legnagyobb össztömege meghaladja a jelzett értéket.", "KRESZ, njt.jog.gov.hu 2026-04-11 14. § (1) t)"),
    ("F033", "MUN", "rule", "Veszélyes anyagot szállító járművön a vezetőn és a kísérőn kívül személyt szállítani tilos.", "KRESZ, njt.jog.gov.hu 2026-04-11 23. § (5)"),
    ("F128", "FEK", "rule", "A gépkocsit üzemi, biztonsági és rögzítő fékrendszerrel, a pótkocsit üzemi és rögzítő fékrendszerrel kell ellátni.", "6/1990 KöHÉM, njt.jog.gov.hu 2021-08-11 30. § (3), 32. § (2)"),
    ("F145", "IDO", "number", "Bármely két egymást követő héten a vezetőnek legalább két rendszeres heti pihenőidőt, vagy egy rendszeres és egy legalább 24 órás csökkentett heti pihenőidőt kell tartania.", "561/2006/EK, KAV Jogszabálygyűjtemény AV 2025-08-25 8. cikk (6)"),
    ("F146", "IDO", "number", "A csökkentett heti pihenőidőt a kérdéses hetet követő harmadik hét vége előtt egészben ki kell egyenlíteni.", "561/2006/EK, KAV Jogszabálygyűjtemény AV 2025-08-25 8. cikk (6b)"),
    ("F148", "IDO", "number", "Kompon vagy vonaton töltött napi pihenőidőt legfeljebb kétszer, összesen legfeljebb 1 órára lehet más tevékenységgel megszakítani.", "561/2006/EK, KAV Jogszabálygyűjtemény AV 2025-08-25 9. cikk (1)"),
    ("F149", "IDO", "number", "A napi és heti vezetési idő legfeljebb 1 órával túlléphető, hogy a vezető a heti pihenőidő megkezdéséhez elérje a munkáltató telephelyét vagy a lakóhelyét.", "561/2006/EK, KAV Jogszabálygyűjtemény AV 2025-08-25 12. cikk"),
    ("F156", "IDO", "condition", "A rendszeres heti pihenőidő helyének eléréséhez a napi és heti vezetési idő legfeljebb 2 órával akkor léphető túl, ha a vezető közvetlenül előtte 30 perces, megszakítás nélküli szünetet tartott.", "561/2006/EK, KAV Jogszabálygyűjtemény AV 2025-08-25 12. cikk"),
    ("F157", "IDO", "rule", "A menetírótól távol töltött egyéb munkát és rendelkezésre állási időt a vezetőnek kézzel kell bejegyeznie az adatrögzítő lapra, a kinyomtatott lapra vagy a menetíróba.", "561/2006/EK, KAV Jogszabálygyűjtemény AV 2025-08-25 6. cikk (5)"),
    ("F159", "IDO", "condition", "A hétvégi korlátozás ideje alatt a határon belépő, korlátozás alá eső jármű a határátkelőhelytől a legközelebbi kijelölt várakozóhelyig közlekedhet.", "190/2008. Korm. r. 5. §"),
    # --- added 2026-12-12, fact-gate fix run ---
    ("F034", "TRA", "sign", "Súlyhatár nélküli Tehergépkocsival behajtani tilos tábla esetén a legfeljebb 3500 kg megengedett legnagyobb össztömegű, zárt kocsiszekrényű tehergépkocsival be szabad hajtani, vontatóval viszont nem.", "KRESZ, njt.jog.gov.hu 2026-04-11 14. § (1) r)"),
    ("F035", "TRA", "sign", "Ha a Legkisebb követési távolság táblán tehergépkocsi jelképe van, a tilalom csak a 3500 kg-ot meghaladó megengedett legnagyobb össztömegű tehergépkocsikra, a vontatókra, a mezőgazdasági vontatókra és a lassú járművekre vonatkozik.", "KRESZ, njt.jog.gov.hu 2026-04-11 14. § (1) e)"),
    ("F037", "TRA", "sign", "A súlyhatár nélküli Járműszerelvénnyel behajtani tilos tábla nem vonatkozik a vonójárműből és egytengelyes pótkocsiból vagy félpótkocsiból álló járműszerelvényre.", "KRESZ, njt.jog.gov.hu 2026-04-11 14. § (1) t)"),
    ("F088", "FEK", "sign", "A Hólánc használata kötelező tábla után legalább egy hajtott tengely gumiabroncsaira hóláncot kell szerelni.", "KRESZ, njt.jog.gov.hu 2026-04-11 13. § (1) k)"),
    ("F089", "FEK", "condition", "Utólag mélyített hornyú gumiabroncs csak akkor használható, ha a gumiabroncsgyártó az utánvágást engedélyezte, ezt az abroncson feltüntette, és az utánvágást az előírások szerint végezték.", "6/1990 KöHÉM, njt.jog.gov.hu 2025-12-23 36. § (4)"),
    ("F090", "FEK", "rule", "Szögbetétes gumiabroncsot Magyarországon tehergépkocsin télen sem szabad használni.", "6/1990 KöHÉM, njt.jog.gov.hu 2025-12-23 36. § (4)"),
    ("F160", "IDO", "number", "Több fős személyzet esetén a vezetőnek az előző napi vagy heti pihenőidő végétől számított 30 órán belül legalább 9 órás napi pihenőidőt kell tartania.", "561/2006/EK, KAV Jogszabálygyűjtemény AV 2025-08-25 8. cikk (5)"),
    ("F161", "IDO", "condition", "A több fős személyzet tagja a 45 perces szünetét a társa által vezetett járműben is megtarthatja, ha közben nem vesz részt a vezetésben.", "561/2006/EK, KAV Jogszabálygyűjtemény AV 2025-08-25 7. cikk"),
    ("F162", "IDO", "rule", "A csökkentett heti pihenőidő kompenzációjaként tartott pihenőt egy másik, legalább 9 órás pihenőidőhöz kell kapcsolni.", "561/2006/EK, KAV Jogszabálygyűjtemény AV 2025-08-25 8. cikk (7)"),
    ("F163", "IDO", "condition", "A tehergépkocsi átvételének helyére vagy onnan vissza utazással töltött idő nem számít pihenőidőnek vagy szünetnek, kivéve kompon vagy vonaton, ha a vezetőnek fekhely áll rendelkezésére.", "561/2006/EK, KAV Jogszabálygyűjtemény AV 2025-08-25 9. cikk (2)"),
    ("F164", "IDO", "rule", "Ha a vezető a telephelyén vagy lakóhelyén kívül álló tehergépkocsihoz a rendelet hatályán kívül eső járművet vezetve jut el, ezt az időt egyéb munkaként kell elszámolni.", "561/2006/EK, KAV Jogszabálygyűjtemény AV 2025-08-25 9. cikk (3)"),
    ("F165", "IDO", "condition", "Több fős személyzet esetén a második vezető jelenléte a vezetési időszak első órájában nem kötelező, utána igen.", "561/2006/EK, KAV Jogszabálygyűjtemény AV 2025-08-25 4. cikk o)"),
]

TOPICS = {}
_RANGES = [
    ('sebességhatárok és autópálya', ['F001', 'F002', 'F003', 'F004', 'F005', 'F010', 'F023']),
    ('előzés, sávhasználat és követési távolság', ['F006', 'F007', 'F008', 'F009', 'F035']),
    ('megállás és várakozás', ['F011', 'F012', 'F013', 'F014']),
    ('behajtási korlátozások és táblák', ['F016', 'F017', 'F018', 'F019', 'F020', 'F022', 'F032', 'F034', 'F037']),
    ('vontatás', ['F024', 'F025', 'F026', 'F027', 'F028']),
    ('motor működése és feltöltés', ['F105']),
    ('üzemanyag-ellátás, hűtés és kenés', ['F103', 'F107']),
    ('fékrendszerek és elektronikus fékszabályozás', ['F121', 'F123', 'F128']),
    ('gumiabroncsok, felszerelés és ellenőrzés', ['F080', 'F081', 'F084', 'F088', 'F089', 'F090']),
    ('rakomány méretei és jelölése', ['F040', 'F041', 'F042', 'F043', 'F044', 'F045', 'F046', 'F047']),
    ('rakományrögzítés', ['F048', 'F049', 'F050']),
    ('tömegek, tengelyterhelés és személyszállítás', ['F051', 'F052', 'F053', 'F054', 'F055', 'F056']),
    ('vezetési idő és szünet', ['F058', 'F059', 'F060', 'F061', 'F062', 'F149', 'F156', 'F161', 'F165']),
    ('pihenőidők', ['F063', 'F064', 'F065', 'F141', 'F142', 'F143', 'F144', 'F145', 'F146', 'F148', 'F160', 'F162', 'F163']),
    ('munkaidő és menetíró', ['F029', 'F131', 'F132', 'F157', 'F164']),
    ('hétvégi korlátozás', ['F134', 'F135', 'F136', 'F137', 'F138', 'F159']),
    ('tűzvédelem', ['F070', 'F071']),
    ('veszélyes áru', ['F030', 'F031', 'F033']),
]
for _name, _ids in _RANGES:
    for _fid in _ids:
        TOPICS[_fid] = _name
