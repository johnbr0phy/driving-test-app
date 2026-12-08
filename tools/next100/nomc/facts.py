"""Fact sheet for nomc (Norway motorcycle theory, klasse A1, A2 and A), in Bokmål.

Source tags: TR = trafikkreglene, BK = forskrift om bruk av kjøretøy, VTL = vegtrafikkloven,
SF = skiltforskriften, FKF = førerkortforskriften, TOF = trafikkopplæringsforskriften,
PVU = forskrift om personlig verneutstyr, PR = forskrift om prikkbelastning, BAL = bilansvarslova,
MFL = motorferdselloven, KF = kjøretøyforskriften, V850A = læreplanen for klasse A (2023),
FK = Full Kontroll (NMCU), SVV = Statens vegvesens nettsider. Full entries in sources.md.
Ids are fixed: a cut fact leaves a gap, and a new fact takes the next free number.
"""
_ROWS = {}


def _add(segment, topic, rows):
    _ROWS.setdefault(segment, []).extend((topic, *r) for r in rows)


# --- Fart og plassering -------------------------------------------------------------------
_add("FAR", "styring og svingteknikk", [
    ("F001", "rule", "For å svinge en tohjuls motorsykkel til høyre i vanlig fart skyver føreren høyre side av styret framover.", "V850A styrekommando"),
    ("F002", "condition", "Motstyring vender forhjulet et kort øyeblikk motsatt vei av svingen, slik at sykkelen legger seg inn i svingen.", "FK motstyring"),
    ("F004", "condition", "Jo høyere farten er, desto mer kraft krever styrekommandoen for å gi samme kursendring.", "FK motstyring og forankring"),
    ("F005", "sequence", "Føreren gir litt gass rett etter styrekommandoen, ikke før den.", "FK gasskontroll"),
    ("F006", "condition", "Rulleomkretsen på et motorsykkeldekk er mindre ut mot kanten enn midt på, så sykkelen motorbremser i nedlegg hvis gassen ikke økes litt.", "FK gasskontroll; V850A gasskontroll"),
    ("F007", "condition", "Svakt økende gass gjennom svingen flytter belastning fra forhjulet til bakhjulet.", "FK gasskontroll"),
    ("F008", "condition", "Slipper føreren gassen brått i en sving, virker motorbremsen omtrent som bakbremsen og bakhjulet kan skrense.", "FK instinktive feilhandlinger"),
    ("F009", "condition", "Kraftig akselerasjon i en sving får motorsykkelen til å reise seg og gå i en videre kurve.", "FK akselerasjon i kurve"),
    ("F011", "sequence", "Føreren flytter blikket inn i svingen rett før svingpunktet, før styrekommandoen blir gitt.", "FK blikkbruk i kurve"),
    ("F012", "condition", "Et for tidlig svingpunkt gjør at føreren skjærer svingen og må korrigere underveis.", "FK blikkbruk i kurve"),
])
_add("FAR", "plassering i feltet", [
    ("F014", "rule", "Statens vegvesens læreplan: Normalplasseringen ved kjøring rett fram er litt til venstre for midten av eget kjørefelt.", "V850A plassering rett fram"),
    ("F015", "rule", "Statens vegvesens læreplan: Før en høyresving plasseres motorsykkelen normalt i venstre del av eget kjørefelt.", "V850A normalplassering i sving"),
    ("F016", "sequence", "Statens vegvesens læreplan: Omtrent midt i en høyresving bør motorsykkelen være til høyre for midten av eget kjørefelt.", "V850A normalplassering i sving"),
    ("F017", "rule", "Statens vegvesens læreplan: Før en venstresving plasseres motorsykkelen normalt inntil kantlinjen i eget kjørefelt.", "V850A normalplassering i sving"),
    ("F018", "condition", "Statens vegvesens læreplan: I en høyresving er risikoen å komme over i møtende kjørefelt, i en venstresving er den utforkjøring.", "V850A normalplassering i sving"),
    ("F019", "rule", "En ferist bør krysses i rett vinkel med motorsykkelen loddrett, også når den er tørr.", "SVV Motorcycling in beautiful Norway"),
])
_add("FAR", "bremseteknikk", [
    ("F021", "condition", "Kraftig bruk av forbremsen flytter belastning til forhjulet, så bakhjulet låser seg lettere når fotbremsen brukes samtidig.", "FK dosering og bremsetrykk"),
    ("F022", "condition", "Bremser føreren med forbremsen i en sving, vil motorsykkelen reise seg og gå rett fram.", "FK bremsing i kurve"),
    ("F023", "rule", "For å følge svingen mens forbremsen er i bruk må føreren motstyre samtidig.", "FK bremsing i kurve"),
    ("F027", "condition", "Passasjer og bagasje gir mer vekt på bakhjulet, så fotbremsen betyr mer for bremseeffekten.", "FK håndbrems og fotbrems"),
    ("F028", "rule", "Under hard bremsing klemmer føreren knærne mot tanken og holder armene avspent, i stedet for å støtte seg på strake armer.", "FK sittestilling ved bremsing"),
    ("F030", "condition", "Hele veigrepet kan brukes til bremsing bare når motorsykkelen går rett fram uten nedlegg.", "FK bremsing med unnamanøver i kurve"),
    ("F031", "sequence", "Før en sving skal farten være tilpasset og bremsen sluppet mykt før føreren når svingpunktet.", "FK forberedelsesfasen"),
])
_add("FAR", "avstand, stopplengde og sikt", [
    ("F032", "number", "Fart i km/t delt på 3,6 gir antall meter motorsykkelen ruller per sekund, for eksempel 25 meter i 90 km/t.", "FK dosering og bremsetrykk"),
    ("F033", "number", "Statens vegvesens råd til motorsyklister er minst tre sekunders avstand til kjøretøyet foran.", "SVV Motorcycling in beautiful Norway"),
    ("F034", "rule", "Avstanden til forankjørende skal være stor nok til at en forbikjørende uten fare kan legge seg imellom.", "TR § 5 nr. 3"),
    ("F035", "condition", "En motorsykkel kan ha tåkelys tent sammen med nærlys i dagslys, mens dette er forbudt i mørket.", "TR § 15 nr. 5"),
    ("F036", "rule", "Under stans på vei skal parkeringslys være tent når lys- eller siktforholdene gjør det nødvendig for at andre skal se kjøretøyet. Fjernlys og nærlys må da ikke være tent.", "TR § 15 nr. 4"),
])
_add("FAR", "feltvalg, motorvei og forbikjøring", [
    ("F037", "condition", "En tohjuls motorsykkel uten sidevogn kan bruke kollektivfelt og sambruksfelt, også når føreren er alene.", "TR § 5 nr. 2"),
    ("F038", "condition", "En motorsykkel kan ikke bruke tungtrafikkfelt, selv om den kan bruke kollektivfelt.", "TR § 5 nr. 2"),
    ("F039", "condition", "En lett motorsykkel kan kjøres på motorvei, mens en moped ikke kan kjøres der.", "TR § 4 nr. 2"),
    ("F040", "rule", "En motorsykkel må ikke kjøres på veiskulderen, som er forbeholdt blant annet sykler og små elektriske motorvogner.", "TR § 5 nr. 1"),
    ("F041", "condition", "Den som lovlig kjører i kollektivfelt, kan kjøre forbi til høyre for kjøretøy i annet felt.", "TR § 12 nr. 1 d"),
    ("F042", "condition", "Forbudet mot forbikjøring i kryss gjelder ikke forbikjøring av et tohjulskjøretøy som ligger til høyre i kjørefeltet.", "TR § 12 nr. 5"),
    ("F044", "condition", "Akselerasjon letter forhjulet, og passasjer og bagasje bak øker faren for at forhjulet løfter seg.", "FK akselerasjon"),
])

# --- Fører og andre trafikanter -----------------------------------------------------------
_add("FOR", "sanser og instinktive feil", [
    ("F045", "condition", "Stirrer føreren på hinderet han vil unngå, styrer motorsykkelen lett mot det.", "FK instinktive feilhandlinger"),
    ("F046", "condition", "Sidesynet er mer følsomt for bevegelse og lys enn den delen av synsfeltet der føreren ser skarpt.", "FK blikkbruk"),
    ("F047", "rule", "I nedlegg skal føreren holde hodet omtrent vannrett i stedet for å la det følge sykkelens helning.", "FK hodets vinkel"),
])
_add("FOR", "samspill med andre", [
    ("F050", "condition", "En motorsykkel er liten og ser derfor ut til å være lenger unna enn den er for en bilist på sideveien.", "FK trafikkregler og samspill"),
    ("F051", "condition", "Når flere motorsykler kjører i følge, må de bakerste ofte holde høyere fart enn de fremste.", "SVV Motorcycling in beautiful Norway"),
    ("F053", "condition", "Syklister og førere av små elektriske motorvogner kan lovlig kjøre forbi en motorsykkel på høyre side.", "TR § 18 nr. 1 og § 20 nr. 1"),
    ("F054", "rule", "En rytter på veien følger i hovedsak reglene for kjørende, ikke reglene for gående.", "TR § 2 nr. 2"),
    ("F056", "definition", "Statens vegvesens læreplan: Handlingsrom er sikkerhetsmarginen motorsyklisten får ved å holde avstand til risikomomenter.", "V850A handlingsrom"),
])
_add("FOR", "miljø og omgivelser", [
    ("F183", "condition", "En vei i utmark som ikke er opparbeidet for kjøring med bil, regnes som utmark, så motorsykkelkjøring der er som hovedregel forbudt.", "MFL § 2 og § 3"),
    ("F184", "condition", "En opparbeidet vei i utmark som ikke er brøytet for kjøring med bil, regnes som utmark etter motorferdselloven.", "MFL § 2"),
])

# --- Fører og eiers ansvar ----------------------------------------------------------------
_add("ANS", "førerkortklasser", [
    ("F061", "number", "Klasse A1 gjelder motorsykler med høyst 125 cm³ slagvolum og høyst 11 kW effekt.", "FKF § 3-4"),
    ("F062", "number", "Klasse A2 gjelder motorsykler med høyst 35 kW effekt.", "FKF § 3-3"),
    ("F063", "number", "I klasse A2 kan forholdet mellom effekt og egenvekt være høyst 0,2 kW/kg.", "FKF § 3-3"),
    ("F064", "condition", "En motorsykkel som er nedtrimmet til klasse A2, kan tidligere ha hatt høyst dobbelt så høy effekt.", "FKF § 3-3"),
    ("F065", "number", "Aldersgrensen for å få klasse A direkte, uten erfaring fra klasse A2, er 24 år.", "FKF § 3-1"),
    ("F066", "number", "Den som har minst to års kjøreerfaring med klasse A2, kan få klasse A fra 20 år.", "FKF § 3-1"),
    ("F067", "number", "For å kjøre trehjuls motorsykkel med over 15 kW effekt må innehaveren av klasse A være minst 21 år.", "FKF § 3-1"),
    ("F068", "condition", "En firehjuls motorsykkel kjøres med førerkort klasse B, ikke klasse A.", "FKF § 3-2 og § 3-5"),
])
_add("ANS", "øvelseskjøring", [
    ("F069", "number", "Øvelseskjøring med lett motorsykkel i klasse A1 kan starte ved 15 år.", "TOF § 2-1; SVV øvelseskjøring motorsykkel"),
    ("F070", "number", "Øvelseskjøring i klasse A2 kan starte ved 16 år.", "TOF § 2-1; SVV øvelseskjøring motorsykkel"),
    ("F071", "condition", "Ledsageren må som hovedregel være fylt 25 år (godkjente trafikklærere 23 år) og ha hatt førerett i samme motorsykkelklasse uavbrutt de siste fem årene.", "TOF § 3-1; SVV øvelseskjøring motorsykkel"),
    ("F072", "condition", "Ledsageren kan følge etter på egen motorsykkel når det er toveis kommunikasjonsutstyr mellom ham og eleven.", "TOF § 2-2"),
    ("F073", "condition", "Ledsagerens egen motorsykkel må være en mellomtung eller tung tohjuls motorsykkel, også når eleven øver i klasse A1.", "TOF § 2-4"),
    ("F074", "rule", "Ved privat øvelseskjøring med motorsykkel skal både eleven og ledsageren ha refleksvest med rød L på hvit bakgrunn.", "TOF § 2-4"),
    ("F075", "condition", "Eleven kan ikke ha med passasjer når ledsageren kjører en annen motorsykkel.", "TOF § 2-4"),
    ("F076", "role", "Ved øvelseskjøring regnes ledsageren som fører av motorvognen.", "VTL § 26"),
])
_add("ANS", "hjelm, passasjer og uhell", [
    ("F077", "condition", "Hjelmpåbudet gjelder ikke under kjøring på parkeringsplass, bensinstasjon eller lignende avgrenset område.", "PVU § 2"),
    ("F078", "condition", "Hjelmpåbudet faller bort på trehjuls motorsykkel med lukket karosseri og montert bilbelte.", "PVU § 2"),
    ("F079", "role", "Føreren er ansvarlig for at passasjerer under 15 år bruker hjelm.", "PVU § 3"),
    ("F081", "condition", "De innblandede skal sørge for at politiet blir varslet når personskaden i et trafikkuhell ikke er ubetydelig.", "VTL § 12"),
    ("F082", "rule", "Etter et uhell med alvorlig personskade må kjøretøy som hovedregel bare flyttes med politiets samtykke.", "VTL § 12"),
])
_add("ANS", "rus, prikker og tap av førerett", [
    ("F083", "number", "En fører regnes alltid som alkoholpåvirket ved mer enn 0,1 milligram alkohol per liter utåndingsluft.", "VTL § 22"),
    ("F084", "number", "Straff for kjøring med over 0,5 promille gir som hovedregel tap av føreretten i minst ett år.", "VTL § 33 nr. 1, jf. § 31"),
    ("F085", "condition", "Den som straffes for å ha latt være å hjelpe skadde etter et trafikkuhell han selv voldte, skal miste føreretten for alltid.", "VTL § 33 nr. 1"),
    ("F086", "condition", "Politiet kan ta alkotest av enhver fører som blir stanset i trafikkontroll, også uten mistanke.", "VTL § 22 a"),
    ("F087", "number", "Åtte prikker i løpet av tre år gir tap av føreretten i seks måneder.", "PR § 4"),
    ("F088", "number", "For liten avstand til forankjørende gir tre prikker når det blir straffet uten tap av føreretten.", "PR § 2 nr. 7 og § 3"),
    ("F089", "number", "Ved fartsgrense 60 km/t eller lavere gir fartsoverskridelse prikker når den er på mer enn 10 km/t.", "PR § 2 nr. 1"),
    ("F091", "number", "Den som kjører motorsykkel uten førerett for klassen, må vente minst seks måneder før han kan få den.", "VTL § 24 a"),
])
_add("ANS", "eier, vognkort og forsikring", [
    ("F092", "rule", "Vognkortets del 1 skal være med under kjøring, mens del 2 skal oppbevares atskilt fra motorsykkelen.", "BK § 2-8"),
    ("F093", "number", "Eierskifte skal meldes til Statens vegvesen innen tre dager.", "BK § 2-27"),
    ("F094", "role", "Den tidligere eieren har ansvaret for at meldingen om eierskifte blir innlevert.", "BK § 2-27"),
    ("F095", "condition", "Den lovpålagte trafikkforsikringen dekker ikke skade på den forsikrede motorsykkelen selv.", "BAL § 5 og § 15"),
])

# --- Kjøretøyet ---------------------------------------------------------------------------
_add("KJO", "dekk og veigrep", [
    ("F096", "number", "Motorsykkeldekk skal ha minst 1,6 mm mønsterdybde om sommeren.", "BK § 1-4 (2)"),
    ("F097", "number", "Motorsykkeldekk skal ha minst 3 mm mønsterdybde fra 1. november til og med første søndag etter 2. påskedag utenfor Nordland, Troms og Finnmark.", "BK § 1-4 (2)"),
    ("F098", "number", "I Nordland, Troms og Finnmark begynner kravet om 3 mm mønsterdybde 16. oktober.", "BK § 1-4 (2)"),
    ("F099", "rule", "Har motorsykkelen piggdekk, skal den ha piggdekk på alle hjul.", "BK § 1-4 (4)"),
    ("F100", "number", "Statens vegvesen: Motorsykkeldekk som er over fem år gamle, blir harde og får dårligere veigrep.", "SVV Teknisk sjekk MC"),
])
_add("KJO", "kjede, lager og demping", [
    ("F102", "rule", "Kjedestrammingen kontrolleres ved å løfte kjedet midt på strekket, der det skal ha litt spill.", "SVV Teknisk sjekk MC"),
    ("F105", "sign", "Ekstra motstand eller lyd når styret beveges fra side til side med hjulet løftet, tyder på feil i styrelageret.", "SVV Teknisk sjekk MC"),
    ("F106", "rule", "Slør i hjullageret kontrolleres ved å bevege øvre og nedre del av hjulet mens det er løftet fritt.", "SVV Teknisk sjekk MC"),
    ("F107", "sign", "En forgaffel som gynger videre etter at den er trykket ned og sluppet, tyder på svak demping.", "SVV Teknisk sjekk MC"),
    ("F109", "definition", "Etterløp er avstanden på bakken mellom styreaksens forlengelse og forhjulets kontaktpunkt, og den gir retningsstabilitet.", "FK egenbalanse og retningsstabilitet"),
    ("F110", "definition", "Støtdemperen bremser fjærens bevegelser, mens fjæren skyver hjulet tilbake mot veien.", "FK fjæring og støtdemping"),
])
_add("KJO", "bremser og hjelpesystemer", [
    ("F025", "rule", "Låser forhjulet seg på en motorsykkel uten ABS, skal føreren lette litt på håndbremsen til hjulet ruller igjen.", "FK håndbrems og fotbrems"),
])
_add("KJO", "hjelm og påbudt utstyr", [
    ("F115", "rule", "Hjelmens passform kontrolleres med hakestroppen festet ved å prøve å dra hjelmen av bakfra.", "SVV MC-utstyr"),
    ("F116", "rule", "En godkjent motorsykkelhjelm skal ha E-merking.", "KF § 42-1"),
    ("F117", "rule", "På motorsykkel skal det være med minst én refleksvest, og den skal passe føreren.", "BK § 1-6"),
    ("F118", "condition", "Varseltrekant er påbudt utstyr i bil, men ikke på motorsykkel.", "BK § 1-6"),
])
_add("KJO", "last og tilhenger", [
    ("F119", "condition", "En motorsykkel må ha slagvolum over 125 cm³ for å kunne trekke tilhenger.", "BK § 4-2 nr. 1"),
    ("F120", "number", "En tilhenger til motorsykkel kan være høyst 1,25 meter bred.", "BK § 4-2 nr. 1"),
    ("F121", "number", "En motorsykkel med vanlig tilhenger kan kjøre høyst 80 km/t selv om fartsgrensen er høyere.", "TR § 13 nr. 4"),
    ("F123", "number", "Minst 20 prosent av motorsykkelens aktuelle totalvekt skal hvile på forhjulet når den er lastet.", "BK § 3-2 nr. 2"),
])

# --- Lover og regler ----------------------------------------------------------------------
_add("LOV", "stans", [
    ("F124", "number", "Det er forbudt å stanse nærmere enn 5 meter fra et veikryss.", "TR § 17 nr. 1 b"),
    ("F125", "condition", "Femmetersregelen ved gangfelt gjelder stans foran gangfeltet, ikke etter det.", "TR § 17 nr. 1 d"),
    ("F126", "number", "Det er forbudt å parkere nærmere enn 20 meter fra skiltet for bussholdeplass.", "TR § 17 nr. 1 h"),
    ("F127", "condition", "Motorsykler kan kjøre i kollektivfelt, men har ikke lov til å stanse der.", "TR § 5 nr. 2 og § 17 nr. 1 g"),
    ("F128", "condition", "En motorsykkel må ikke parkeres på fortau, selv om sykkel kan parkeres der når den ikke hindrer noen.", "TR § 17 nr. 1 c og § 18 nr. 4"),
])
_add("LOV", "parkering", [
    ("F129", "condition", "Foran en innkjørsel er det forbudt å parkere, men ikke å stanse kort for å sette av en passasjer.", "TR § 17 nr. 2 a og § 1 k"),
    ("F130", "definition", "Å bli stående og vente er parkering selv om føreren blir sittende på motorsykkelen.", "TR § 1 k"),
    ("F131", "condition", "På forkjørsvei er parkering på kjørebanen forbudt når fartsgrensen er høyere enn 50 km/t.", "TR § 17 nr. 3"),
    ("F132", "condition", "På gatetun er parkering bare tillatt på særskilt anviste plasser.", "TR § 17 nr. 2 d"),
    ("F133", "rule", "På en møteplass er parkering forbudt i veiens hele bredde der kjørebanen er utvidet.", "TR § 17 nr. 2 b"),
])
_add("LOV", "forbikjøring etter reglene", [
    ("F134", "condition", "Forbikjøring i et kryss er tillatt når det er to eller flere kjørefelt i kjøreretningen.", "TR § 12 nr. 5 a"),
    ("F135", "condition", "Forbikjøring i et kryss er tillatt når trafikken på den kryssende veien har vikeplikt ved skilt.", "TR § 12 nr. 5 d"),
    ("F136", "condition", "Forbikjøring ved bakketopp er tillatt i et kjørefelt der motgående trafikk ikke er tillatt.", "TR § 12 nr. 5"),
    ("F138", "condition", "Når foranliggende kjøretøy tydelig forbereder en venstresving, skal forbikjøring skje til høyre.", "TR § 12 nr. 1 a"),
])
_add("LOV", "anvisninger, lys og fri vei", [
    ("F139", "sequence", "Politiets anvisning går foran trafikklys, trafikklys går foran vikepliktskilt, og skilt går foran trafikkreglene.", "TR § 3"),
    ("F140", "sign", "Når en politibetjent holder armen rett ut, skal den som kommer forfra eller bakfra stanse, mens den som kommer fra siden kan passere.", "SF § 25 a"),
    ("F141", "sign", "Når en politibetjent holder armen rett opp, skal trafikanter fra alle retninger stanse.", "SF § 25 b"),
    ("F143", "condition", "Plikten til å gi fri vei for utrykningskjøretøy utløses av blinkende blått lys, også uten sirene.", "TR § 10 nr. 1 og § 14 nr. 3"),
])

# --- Skilt og oppmerking ------------------------------------------------------------------
_add("SKI", "skilt med egen betydning for MC", [
    ("F145", "sign", "Forbudsskiltet for motorsykkel gjelder også moped.", "SF § 8, skilt 306.4"),
    ("F146", "sign", "Skiltet «Forbikjøringsforbud» gjelder forbikjøring av motorvogn med flere enn to hjul, så en tohjuls motorsykkel kan kjøres forbi.", "SF § 8, skilt 334"),
    ("F147", "sign", "Motorsykkelsymbolet på underskilt gjelder tohjuls motorsykkel med og uten sidevogn og tohjuls moped.", "SF § 18, symbol 807.7"),
])
_add("SKI", "fare- og vikepliktskilt", [
    ("F150", "sign", "Fareskiltet «Farlig vegkryss» varsler et kryss der vanlig vikeplikt fra høyre gjelder.", "SF § 4, skilt 124"),
    ("F151", "sign", "Skiltet «Forkjørskryss» varsler et kryss der trafikken fra sideveien har vikeplikt ved skilt.", "SF § 6, skilt 210"),
    ("F152", "sign", "Skiltet «Vikeplikt overfor møtende kjørende» forbyr innkjøring bare når møtende da blir hindret.", "SF § 6, skilt 212"),
    ("F153", "sign", "Ved skiltet «Sammenfletting» skal førerne tilpasse seg gjensidig, mens den som ligger i et felt med «Kjørefelt slutter», har vikeplikt.", "SF § 12, skilt 530 og 532"),
])
_add("SKI", "hvor skilt gjelder", [
    ("F154", "rule", "Et forbudsskilt gjelder som hovedregel fram til nærmeste veikryss.", "SF § 7 nr. 2"),
    ("F155", "condition", "Skiltet «Fartsgrense» oppheves ikke av et veikryss, men gjelder til en ny fartsregulering er skiltet.", "SF § 8, skilt 362"),
    ("F156", "condition", "Skiltet «Vendingsforbud» gjelder til og med første veikryss.", "SF § 8, skilt 332"),
    ("F157", "condition", "Skiltet «Parkering forbudt» gjelder bare på den siden av veien der det er satt opp.", "SF § 8, skilt 372"),
    ("F158", "sign", "Røde klokkeslett på underskilt gjelder søndager, helligdager og offentlige høytidsdager.", "SF § 18, skilt 806"),
    ("F159", "sign", "Skråstripene på en hindermarkering peker ned mot den siden hinderet kan passeres på.", "SF § 20, skilt 906"),
])
_add("SKI", "veioppmerking og signaler", [
    ("F160", "sign", "Dobbel gul varsellinje skiller kjørefelt der kjøreretningen kan varieres.", "SF § 22, linje 1006"),
    ("F161", "condition", "Ved kombinerte linjer kan den som har kjørt over i møtende felt, kjøre tilbake selv om sperrelinjen nå er nærmest.", "SF § 22, linje 1006"),
    ("F162", "rule", "En profilert linje med tettsittende ribber regnes som heltrukken linje.", "SF § 21 nr. 4"),
    ("F163", "condition", "En pil i kjørefeltet angir påbudt kjøreretning når feltet er begrenset av sperrelinje.", "SF § 22, symbol 1034"),
    ("F164", "sign", "Gul langsgående oppmerking skiller motgående kjøreretninger eller tydeliggjør kjøreretninger, mens hvit linje skiller vanlige felt i samme retning. Oppmerking av sykkelfelt mot enveisregulering er også hvit.", "SF § 21 nr. 3"),
    ("F165", "sign", "Oppmerket gangfelt gjelder selv om gangfeltskiltet ikke er satt opp.", "SF § 22, oppmerking 1024"),
    ("F166", "condition", "Ved fast gult lys skal føreren stanse, med mindre han er kommet så langt at stans ikke kan skje uten fare.", "SF § 24, signal 1080"),
])

# --- Vikeplikt ----------------------------------------------------------------------------
_add("VIK", "høyreregel, sving og skilt", [
    ("F167", "condition", "I et kryss uten skilt gjelder høyreregelen også for kjøretøy som kommer fra en smalere vei.", "TR § 7 nr. 2"),
    ("F168", "rule", "Motorsyklisten som skal svinge til venstre i et uregulert kryss, har vikeplikt for møtende som skal rett fram.", "TR § 7 nr. 2"),
    ("F169", "rule", "Motorsyklisten som skal svinge til høyre, har vikeplikt for syklende som skal rett fram på kjørebanen eller skulderen.", "TR § 7 nr. 3"),
    ("F170", "rule", "Ved stoppskilt uten stopplinje skal føreren stanse så nær den kryssende veien som mulig.", "SF § 6, skilt 204"),
])
_add("VIK", "utkjøring, vending og innsnevring", [
    ("F171", "rule", "Den som kjører ut fra gatetun eller bensinstasjon, har vikeplikt for trafikk fra begge sider.", "TR § 7 nr. 4"),
    ("F172", "condition", "Den som kommer fra en vei som ikke er åpen for alminnelig ferdsel, har vikeplikt også uten skilt.", "TR § 7 nr. 4"),
    ("F174", "condition", "Når en del av veien er sperret, har den føreren vikeplikt som har sperringen på sin side.", "TR § 7 nr. 6"),
])
_add("VIK", "buss, trikk, gående og syklende", [
    ("F175", "number", "Plikten til å vike for en buss som blinker ut fra holdeplass, gjelder på veier med fartsgrense 60 km/t eller lavere.", "TR § 7 nr. 5"),
    ("F176", "condition", "Føreren skal gi fri vei for trikk også når trikken kommer fra venstre i et uregulert kryss.", "TR § 10 nr. 2"),
    ("F178", "condition", "En syklist som krysser veien fra en sykkelvei, har vikeplikt for motorsyklisten som følger veien.", "TR § 7 nr. 4"),
    ("F179", "condition", "På gatetun har kjørende vikeplikt for gående overalt, ikke bare i gangfelt.", "TR § 9 nr. 2"),
])
_add("VIK", "feltskifte og fletting", [
    ("F181", "condition", "Når to vanlige kjørefelt i samme retning blir til ett, har ingen av feltene vikeplikt, og førerne kjører annenhver gang.", "TR § 8 nr. 1"),
    ("F182", "role", "Fører i fartsøkningsfeltet tilpasser farten, og førerne i feltet ved siden av skal lette innkjøringen.", "TR § 8 nr. 2"),
])

FACTS, TOPICS = [], {}
for _seg, _rows in _ROWS.items():
    for _topic, _fid, _typ, _text, _tag in _rows:
        FACTS.append((_fid, _seg, _typ, _text, _tag))
        TOPICS[_fid] = _topic
