"""Fact sheet for nodrosje (Norway taxi driver theory test), in Bokmål.

Source tags: TR = trafikkreglene, VTL = vegtrafikkloven, BK = forskrift om bruk av kjøretøy,
PVU = forskrift om personlig verneutstyr, YTL = yrkestransportlova, YTF = yrkestransportforskriften,
MOB = mobiltelefonforskriften, PR = prikkforskriften, BAL = bilansvarslova, MAX = maksimalprisforskriften
for drosje (2010-1307), PRIS = prisopplysningsforskriften, KAM = forskrift om kameraovervåking i
virksomhet, SVV = Statens vegvesen, DT = Datatilsynet, TT = Trygg Trafikk. Full entries in sources.md.
"""
_ROWS = {}


def _add(segment, topic, rows):
    _ROWS.setdefault(segment, []).extend((topic, *r) for r in rows)


# --- Trafikksikkerhet og framkommelighet ----------------------------------------------------
_add("TRA", "fart, veigrep og stopplengde", [
    ("F001", "number", "I 80 km/t kjører bilen omtrent 22 meter i sekundet.", "SVV synlighet, stopplengder"),
    ("F002", "condition", "Dobles farten på flat vei med samme veigrep, blir bremselengden fire ganger så lang.", "SVV M1-notat, bremseformel S = V²/2a"),
    ("F007", "number", "Etter trafikkreglene er gangfart høyeste tillatte fart på gågate og gatetun.", "TR § 13 nr. 3"),
])
_add("TRA", "mørke, lys og tunnel", [
    ("F010", "number", "Statens vegvesen: En fotgjenger uten refleks blir synlig først på 25 til 30 meters avstand i mørket når bilen bruker nærlys.", "SVV synlighet, fakta om refleks"),
    ("F011", "number", "Statens vegvesen: En fotgjenger med refleks blir synlig på omtrent 140 meters avstand når bilen bruker nærlys.", "SVV synlighet, fakta om refleks"),
    ("F012", "condition", "En bil som kjører med kjørelys om dagen, trenger ikke ha baklysene tent, men de må være tent i tunnel.", "SVV lys"),
    ("F013", "rule", "En personbil kan ikke bruke tåkelys foran sammen med nærlys.", "TR § 15 nr. 5; SVV lys"),
    ("F014", "rule", "Når en bil stanser i mørket på vei der den trenger lys for å bli sett, skal parkeringslyset være tent, og nærlyset må ikke være tent.", "TR § 15 nr. 4"),
])
_add("TRA", "forbikjøring, felt og fletting", [
    ("F018", "condition", "Den som lovlig kjører i kollektivfelt, kan kjøre forbi på høyre side av kjøretøy i feltet ved siden av.", "TR § 12 nr. 1 d"),
    ("F019", "condition", "Drosjer har ikke generell rett til å bruke kollektivfelt. Trafikkskiltet må tillate drosje i feltet.", "TR § 5 nr. 2"),
    ("F020", "condition", "Forbikjøring i et veikryss er tillatt når trafikken i krysset er regulert med trafikklys.", "TR § 12 nr. 5 c"),
    ("F021", "condition", "Forbikjøring i et veikryss er tillatt når det er to eller flere kjørefelt i kjøreretningen.", "TR § 12 nr. 5 a"),
    ("F022", "rule", "En trikk kan passeres på høyre side mens den kjører.", "TR § 12 nr. 1 b"),
    ("F023", "condition", "Når to vanlige kjørefelt i samme retning går sammen til ett, har ingen av feltene vikeplikt, og førerne skal slippe fram hverandre vekselvis.", "TR § 8 nr. 1"),
    ("F024", "role", "Fører i fartsøkningsfeltet tilpasser farten til trafikken, og førerne i feltet ved siden av skal lette innkjøringen.", "TR § 8 nr. 2"),
])
_add("TRA", "vikeplikt og fri vei", [
    ("F027", "condition", "Vikeplikten for buss som blinker ut fra holdeplass, gjelder ikke for drosje. Drosjen som forlater en holdeplass, har selv vikeplikt.", "TR § 7 nr. 4 og nr. 5"),
    ("F028", "number", "Bilister har vikeplikt for buss som blinker ut fra holdeplass når fartsgrensen er 60 km/t eller lavere.", "TR § 7 nr. 5"),
    ("F029", "condition", "Bilføreren skal gi fri vei for en trikk som kommer fra venstre i et kryss uten skilt og lys.", "TR § 10 nr. 2"),
    ("F031", "condition", "Når en del av veien er sperret og to biler møtes, har den føreren vikeplikt som har sperringen på sin side.", "TR § 7 nr. 6"),
    ("F032", "rule", "Bilføreren som svinger til høyre, har vikeplikt for en syklist som skal rett fram på kjørebanen eller veiskulderen.", "TR § 7 nr. 3"),
])
_add("TRA", "stans ved på- og avstigning", [
    ("F034", "condition", "Innenfor 20 meter fra skiltet på en bussholdeplass kan en drosje slippe av en passasjer bare når det ikke er til hinder for buss, drosje eller trikk.", "TR § 17 nr. 1 h"),
    ("F035", "condition", "Drosjen kan ikke stanse i kollektivfelt for å slippe av en passasjer, selv om den har lov til å kjøre der.", "TR § 17 nr. 1 g"),
    ("F036", "condition", "Foran en innkjørsel er det parkering som er forbudt, så en kort stans for å slippe av en passasjer er tillatt når stans ikke er forbudt av andre grunner.", "TR § 17 nr. 2 a"),
    ("F037", "condition", "Femmetersregelen ved gangfelt gjelder stans før gangfeltet, ikke etter det.", "TR § 17 nr. 1 d"),
    ("F038", "definition", "Å vente på en bestilt kunde ved veikanten regnes som parkering, selv om sjåføren blir sittende i bilen.", "TR § 1 k"),
    ("F039", "number", "På forkjørsvei er det forbudt å parkere på kjørebanen når fartsgrensen er høyere enn 50 km/t.", "TR § 17 nr. 3"),
    ("F040", "rule", "Avstanden på 5 meter til et veikryss måles fra punktet der fortauskanten eller veikanten begynner å runde.", "TR § 17 nr. 1 b"),
])
_add("TRA", "føreren: trøtthet, syn og oppmerksomhet", [
    ("F041", "number", "Trygg Trafikk anbefaler at en trøtt fører stopper og sover i 15 minutter.", "TT hvile"),
    ("F042", "number", "Statens vegvesen regner vanligvis med en reaksjonstid på ett sekund for en oppmerksom fører.", "SVV synlighet, fakta om refleks"),
    ("F044", "role", "Innehaveren av en kjøreseddel skal selv melde fra til politiet når synet eller hørselen ikke lenger oppfyller kravene.", "YTL § 37 b"),
])

# --- Føreren og kjøretøyet -------------------------------------------------------------------
_add("KJO", "kjøreseddel", [
    ("F045", "number", "Aldersgrensen for å få kjøreseddel er 20 år.", "YTL § 37 c"),
    ("F046", "number", "En drosjesjåfør må ha hatt førerkort klasse B uten avbrudd i minst to år for å få kjøreseddel.", "YTL § 37 c"),
    ("F047", "condition", "Helsekravene for kjøreseddel er de samme som for førerkort klasse D og DE, ikke klasse B.", "YTL § 37 c"),
    ("F048", "role", "Det er politiet som utsteder kjøreseddel, ikke Statens vegvesen eller fylkeskommunen.", "YTL § 37 a"),
    ("F049", "condition", "Kjøreseddelen gjelder i hele landet, og innehaveren trenger ikke ny når han flytter.", "YTL § 37 a"),
    ("F050", "number", "Kjøreseddelen gjelder som hovedregel i ti år for en sjåfør under 60 år.", "YTL § 37 a"),
    ("F051", "number", "For en sjåfør over 60 år gjelder kjøreseddelen i fem år, men ikke lenger enn til sjåføren fyller 75 år.", "YTL § 37 a"),
])
_add("KJO", "pliktmessig avhold og rus", [
    ("F054", "number", "Drosjesjåføren må ikke drikke alkohol de siste 8 timene før tjenestetiden begynner.", "VTL § 22 b"),
    ("F055", "condition", "I tjenestetiden er enhver mengde alkohol forbudt for drosjesjåføren, også når promillen er under 0,2.", "VTL § 22 b og § 22"),
    ("F056", "number", "En bilfører regnes alltid som påvirket ved mer enn 0,1 milligram alkohol per liter utåndingsluft.", "VTL § 22"),
    ("F057", "number", "En bilfører som forstår at kjøringen kan bli etterforsket av politiet, må som hovedregel ikke drikke alkohol de første seks timene etter kjøringen.", "VTL § 22"),
])
_add("KJO", "reaksjoner ved overtredelser", [
    ("F059", "number", "Åtte prikker i løpet av tre år fører til at føreren mister føreretten i seks måneder.", "PR § 4"),
    ("F060", "number", "For liten avstand til forankjørende gir tre prikker når føreren blir straffet uten tap av føreretten.", "PR § 2 nr. 7 og § 3"),
    ("F061", "number", "Der fartsgrensen er 60 km/t eller lavere, begynner fartsprikkene når overskridelsen er mer enn 10 km/t.", "PR § 2 nr. 1"),
    ("F062", "condition", "Et forenklet forelegg som blir gitt på stedet, faller bort hvis føreren ikke vedtar det med en gang.", "VTL § 31 b"),
])
_add("KJO", "vognkort, eier og forsikring", [
    ("F063", "rule", "Vognkortets del 1 skal være med i bilen under kjøring, mens eieren skal oppbevare del 2 atskilt fra bilen.", "BK § 2-8"),
    ("F064", "number", "Eierskifte av bil skal meldes til Statens vegvesen innen tre dager.", "BK § 2-27; VTL § 15"),
    ("F065", "role", "Ved eierskifte er det den tidligere eieren som har ansvaret for at salgsmeldingen blir levert.", "BK § 2-27"),
    ("F066", "condition", "Den påbudte ansvarsforsikringen dekker ikke skade på den forsikrede bilen selv.", "BAL § 5 og § 15; NAF forsikring"),
    ("F067", "condition", "Delkasko dekker glasskader, brann og tyveri, men ikke kollisjonsskade på egen bil som føreren selv har skyld i.", "NAF forsikring"),
    ("F068", "number", "En bil uten lovlige kjennemerker kan stå parkert på offentlig vei i høyst 14 dager.", "VTL § 17"),
])
_add("KJO", "dekk, utstyr og kontroll", [
    ("F069", "number", "En personbil skal ha minst 3 mm mønsterdybde i vinterperioden.", "BK § 1-4; SVV dekk"),
    ("F070", "number", "I Nordland, Troms og Finnmark begynner vinterperioden for mønsterdybde og piggdekk 16. oktober.", "BK § 1-4; SVV dekk"),
    ("F071", "number", "En personbil skal ha minst 1,6 mm mønsterdybde i sommerperioden.", "BK § 1-4; SVV dekk"),
    ("F072", "condition", "En personbil med piggdekk på bare én aksel kan brukes hvis den har kjetting på den andre akselen.", "BK § 1-4"),
    ("F073", "rule", "Et plassbesparende reservehjul på personbil kan bare brukes fram til nærmeste verksted.", "BK § 1-4"),
    ("F075", "number", "Statens vegvesen anbefaler å etterstramme hjulboltene etter omtrent 40 kilometer når hjulene er skiftet.", "SVV dekk"),
])

# --- Sikring av passasjerer og last ----------------------------------------------------------
_add("SIK", "bilbelte og sitteplasser", [
    ("F076", "condition", "Beltepåbudet gjelder også for sjåføren i en drosje, for forskriften har ikke noe unntak for drosje.", "PVU § 1"),
    ("F077", "number", "En passasjer kan selv få gebyr for å la være å bruke bilbelte fra han er 15 år.", "PVU § 3"),
    ("F078", "condition", "Beltepåbudet gjelder ikke mens bilen rygger.", "PVU § 1, unntak b"),
    ("F079", "condition", "Beltepåbudet gjelder ikke under kjøring på en bensinstasjon eller parkeringsplass.", "PVU § 1, unntak c"),
    ("F081", "condition", "En personbil kan ha med ett barn mer enn antallet registrerte sitteplasser for hvert fastmontert og godkjent ekstra barnesete, så lenge tillatte vekter ikke overskrides.", "BK § 3-1"),
])
_add("SIK", "sikring av barn", [
    ("F082", "number", "Et barn under 135 cm skal alltid bruke godkjent barnesikringsutstyr i en bil med belter, også i drosje.", "PVU § 1 b og c; SVV barn"),
    ("F083", "condition", "Et barn mellom 135 og 150 cm kan bruke vanlig bilbelte når bilen ikke har godkjent barnesikringsutstyr.", "PVU § 1 c"),
    ("F084", "number", "I en bil uten bilbelter er det forbudt å ha med barn under 3 år.", "PVU § 1 d"),
    ("F085", "number", "Statens vegvesen: Et barn under 140 cm bør ikke sitte i forsetet foran en aktiv kollisjonspute.", "SVV barn"),
    ("F086", "condition", "Barneseter godkjent etter R129 velges etter barnets høyde, mens seter etter R44 er delt inn etter vekt.", "SVV barn"),
    ("F087", "number", "Barn i barnesete godkjent etter R129 skal sitte bakovervendt til de er minst 15 måneder.", "SVV barn"),
])
_add("SIK", "rullestol og hjelpemidler", [
    ("F088", "rule", "Nav: Når en passasjer sitter i rullestol i bil, er hoftebeltet på stolen ikke nok. Passasjeren må ha trepunktsbelte.", "Nav, Rullestol som sete i bil"),
    ("F092", "rule", "Nav: En rullestol må være kollisjonstestet for bruk i bil før den kan brukes som sete under kjøring.", "Nav, Rullestol som sete i bil"),
    ("F093", "number", "En bil som transporterer funksjonshemmede mot betaling og er registrert etter 1. mars 2007, skal ha et pulverapparat på minst 2 kg.", "BK § 1-5"),
])
_add("SIK", "bagasje og bevegelsesenergi", [
    ("F094", "condition", "Når farten dobles, blir bevegelsesenergien til bagasjen fire ganger så stor.", "Bevegelsesenergi = 1/2 mv²; SVV M1-notat, bremseformel"),
    ("F095", "condition", "Når vekten av bagasjen dobles og farten er den samme, blir bevegelsesenergien dobbelt så stor.", "Bevegelsesenergi = 1/2 mv²; SVV M1-notat, bremseformel"),
])
_add("SIK", "takgrind, skiboks og sykkelstativ", [
    ("F099", "number", "Last på taket av en personbil skal være sikret med en kraft forover som tilsvarer hele lastens vekt.", "BK § 3-3"),
    ("F100", "number", "Last på taket av en personbil skal være sikret med en kraft til sidene som tilsvarer halvparten av lastens vekt.", "BK § 3-3"),
    ("F102", "rule", "Statens vegvesen: En skiboks skal pakkes slik at den er fylt ut framover og mot sidene.", "SVV Pakk bilen riktig"),
    ("F103", "number", "En sykkel som står på tvers bak på en bil med bredde 180 cm eller mindre, kan være høyst 180 cm lang målt vannrett.", "BK § 3-4, sykkel på bil"),
    ("F104", "condition", "Når en sykkel på stativ skjuler lysene eller kjennemerket, må bilen ha en lysbjelke som også viser bilens kjennemerke.", "BK § 3-4, sykkel på bil"),
    ("F105", "number", "Last som stikker mer enn 1 meter ut bak bilen, skal merkes ytterst.", "BK § 3-4 nr. 3"),
    ("F106", "condition", "Last som stikker ut foran bilen, skal merkes uansett hvor kort den stikker ut.", "BK § 3-4 nr. 3"),
])

# --- Førstehjelp og krisehåndtering ----------------------------------------------------------
_add("FHJ", "plikter ved trafikkuhell", [
    ("F107", "condition", "De innblandede skal sørge for at politiet blir varslet når noen får en skade som ikke er ubetydelig.", "VTL § 12 tredje ledd"),
    ("F108", "condition", "Etter et uhell med alvorlig personskade kan bilene flyttes uten politiets samtykke bare når de ellers gir vesentlig fare eller uforholdsmessig trafikkhindring.", "VTL § 12 fjerde ledd"),
    ("F109", "condition", "Etter et uhell med bare materiell skade skal en bil som er til fare eller hinder, flyttes straks uten å vente på politiet.", "VTL § 12 fjerde ledd"),
    ("F110", "rule", "En fører som er innblandet i et uhell med en lånt bil, skal oppgi både sitt eget og eierens navn og adresse.", "VTL § 12 annet ledd"),
    ("F113", "condition", "Den som straffes for å ha latt være å hjelpe skadde etter et trafikkuhell han selv voldte, skal som hovedregel miste føreretten for alltid. Tiden kan bare settes kortere i helt spesielle tilfeller.", "VTL § 33 nr. 1"),
])
_add("FHJ", "sikring, varsling og brann", [
    ("F114", "number", "Ved nødstans bør varseltrekanten om mulig stå minst 150 meter fra bilen.", "BK § 1-6"),
    ("F115", "number", "En fører som kjører på et dyr, skal melde fra til politiet på 02800.", "SVV ulykkessted"),
    ("F116", "number", "Telefonnummeret til veitrafikksentralen er 175, og det brukes for å melde om gjenstander i veien.", "SVV vinter"),
    ("F117", "condition", "Ved brann i tunnel bør føreren ringe fra nødtelefonen og ikke mobilen, for da ser veitrafikksentralen hvor i tunnelen han er.", "SVV tunnelbrann"),
    ("F118", "condition", "Når noen bruker et brannslokkingsapparat i en tunnel, går det automatisk alarm hos veitrafikksentralen.", "SVV tunnelbrann"),
])
_add("FHJ", "skademelding", [
    ("F120", "role", "Det er forsikringsselskapene som avgjør skyldspørsmålet etter en kollisjon, ikke partene i skademeldingen.", "NAF skademelding"),
    ("F122", "condition", "Når det ikke kan bevises hvem som har skyld i en kollisjon, må hver part dekke sin egen skade.", "NAF skademelding"),
])
_add("FHJ", "luftveier og hjerte- og lungeredning", [
    ("F123", "number", "Ved hjerte- og lungeredning på voksne gis 30 brystkompresjoner og deretter 2 innblåsinger.", "Helsenorge HLR"),
    ("F124", "number", "Takten på brystkompresjonene er 100 til 120 i minuttet.", "Helsenorge HLR"),
    ("F125", "number", "Brystkassen på en voksen skal trykkes 5 til 6 cm ned ved brystkompresjoner.", "Helsenorge HLR"),
    ("F126", "sequence", "Hjerte- og lungeredning på barn starter med fem innblåsinger før brystkompresjonene.", "Helsenorge HLR"),
    ("F127", "number", "Brystkassen på et barn skal trykkes ned omtrent en tredel av dybden.", "Helsenorge HLR"),
    ("F128", "number", "Hjelperen skal bruke høyst 10 sekunder på å sjekke om en bevisstløs person puster normalt.", "Helsenorge bevisstløshet"),
    ("F129", "condition", "En bevisstløs person som puster normalt, skal legges i sideleie også ved mistanke om nakkeskade.", "Helsenorge bevisstløshet"),
])
_add("FHJ", "blødning, sjokk og akutt sykdom", [
    ("F130", "rule", "Når blodet trenger gjennom en trykkbandasje, legges en ny bandasje utenpå uten å fjerne den første.", "NHI blødning"),
    ("F132", "rule", "Førstehjelperen skal notere klokkeslettet når en tourniquet blir satt på.", "NHI blødning"),
    ("F133", "definition", "I førstehjelp betyr sjokk svikt i blodsirkulasjonen, ikke en sterk følelsesmessig reaksjon.", "NHI sjokk"),
    ("F134", "number", "Når en person med kjent epilepsi har krampeanfall, skal hjelperen ringe 113 hvis anfallet varer i mer enn fem minutter.", "Røde Kors, Kvalifisert førstehjelp 2025"),
])

# --- Service, kommunikasjon og passasjersikkerhet --------------------------------------------
_add("SER", "pris og kvittering", [
    ("F135", "rule", "Når kunden oppgir et bestemt reisemål, skal han få et pristilbud med totalpris før turen blir avtalt, uten å måtte be om det.", "PRIS § 25d"),
    ("F136", "rule", "Når det finnes både pristilbud, fastpris og parallelltakst for drosjeturen, skal kunden betale det som gir lavest totalpris.", "MAX § 3; PRIS § 25d"),
    ("F137", "definition", "Parallelltakst betyr at tidstakst og avstandstakst løper samtidig under hele drosjeturen.", "MAX § 2"),
    ("F138", "condition", "Passasjeren skal få spesifisert kvittering når drosjeturen er ferdig, også når han ikke ber om den.", "PRIS § 25e"),
    ("F139", "number", "I områder med maksimalpris er tilkjøring på inntil 10 km til en bestilt tur inkludert i starttaksten.", "MAX § 7"),
    ("F140", "condition", "Kommer drosjen før avtalt tid i et område med maksimalpris, kan tidstaksten først løpe fra det avtalte tidspunktet.", "MAX § 7, merknad"),
    ("F141", "condition", "I områder med maksimalpris kan rullestoltillegget bare kreves når passasjeren sitter i rullestolen under turen.", "MAX § 11"),
    ("F142", "condition", "I områder med maksimalpris kan ikke sjåføren kreve et eget tillegg for passering av bomring.", "MAX § 10"),
])
_add("SER", "taksameter, merking og logg", [
    ("F143", "rule", "Både løyvenummeret og kjøreseddelen skal være synlige fra passasjerens plass i drosjen.", "YTF § 48"),
    ("F145", "rule", "Taklykten på en drosje skal vise TAXI og løyvenummeret både foran og bak.", "YTF § 48"),
])
_add("SER", "personvern og kamera", [
    ("F147", "condition", "Datatilsynet: Kontinuerlig kameraovervåking i drosje er som hovedregel ikke tillatt.", "DT Hvor er kameraovervåking lov, drosje"),
    ("F148", "condition", "Datatilsynet: Stillbilder ved start og slutt på drosjeturen, eller et kamera som slås på manuelt i en truende situasjon, er normalt nok.", "DT Hvor er kameraovervåking lov, drosje"),
    ("F150", "condition", "Å følge med på en skjerm uten å gjøre opptak regnes også som kameraovervåking.", "DT Kameraovervåking, hva er lov"),
    ("F152", "condition", "Helseopplysninger fra en pasienttur er en særlig kategori personopplysninger, men navn og adresse er det ikke.", "DT Hva er en personopplysning"),
])
_add("SER", "service, kvalitet og klage", [
    ("F154", "definition", "Opplysninger om pris og kort ventetid på telefonen før turen er periferiservice, ikke kjerneservice.", "NDLA Kjennetegn på god helseservice"),
    ("F156", "sequence", "En kunde som vil klage på prisen, klager først til drosjesentralen og deretter til Forbrukertilsynet hvis han ikke får medhold.", "YTL § 9 e"),
])
_add("SER", "kommunikasjon", [
    ("F157", "definition", "Verbal kommunikasjon omfatter både tale og skrift, så en tekstmelding til kunden er verbal.", "NDLA Verbal kommunikasjon"),
    ("F158", "definition", "Stemmestyrke, tonefall og pauser regnes som ikke-verbal kommunikasjon.", "NDLA Ikke-verbal kommunikasjon"),
    ("F159", "condition", "Samtalen er som regel toveiskommunikasjon også når passasjeren mangler talespråk og svarer med kroppsspråk.", "NDLA Enveis- og toveiskommunikasjon"),
    ("F160", "definition", "I kommunikasjonsmodellen er utydelig tale fra avsenderen også støy, ikke bare lyder fra omgivelsene.", "NDLA Modell for kommunikasjon"),
])
_add("SER", "mobil, navigasjon og førerstøtte", [
    ("F161", "condition", "Forbudet mot håndholdt mobil under kjøring gjelder all betjening av telefonen, ikke bare samtaler og meldinger.", "MOB § 1"),
    ("F165", "condition", "Intelligent fartsassistanse som føreren har slått av, er på igjen neste gang bilen startes.", "TT teknologi"),
    ("F166", "definition", "eCall ringer alarmsentralen fra bilen ved en ulykke og oppgir bilens posisjon.", "TT ny teknologi"),
])
_add("SER", "pasient-, TT- og skolekjøring", [
    ("F167", "role", "Det er fylkeskommunen som driver TT-ordningen og fastsetter reglene, så de varierer mellom fylkene.", "SNL TT-ordningen"),
    ("F168", "condition", "TT-ordningen er først og fremst for fritidsreiser, mens reiser til behandling går som pasientreiser.", "SNL TT-ordningen"),
    ("F169", "condition", "Ledsageren til en pasient betaler ikke egenandel på en pasientreise.", "Pasientreiseforskriften, egenandel"),
])
_add("SER", "hittegods og pakker", [
    ("F172", "condition", "Den som finner en gjenstand i et offentlig transportmiddel, kan ikke kreve finnerlønn.", "Hittegodsloven § 9"),
    ("F173", "condition", "Ved pakkelevering etter vegfraktloven er fraktføreren ansvarlig for skade på pakken også når skaden skyldes feil på bilen.", "Vegfraktloven § 27 og § 28"),
])
_add("SER", "passasjerer med særlige behov", [
    ("F175", "rule", "Norges Blindeforbund: Ved ledsaging holder den blinde passasjeren sjåførens arm rett over albuen og går et halvt skritt bak.", "Blindeforbundet, Gode råd"),
    ("F176", "condition", "Norges Blindeforbund: En drosjesjåfør kan ikke avvise en førerhund med allergi som grunn.", "Blindeforbundet, Diskriminering"),
    ("F177", "rule", "Norges Blindeforbund: Førerhunden ligger normalt på gulvet i en sedan og i bagasjerommet i en stasjonsvogn.", "Blindeforbundet, Førerhund og samfunnet"),
    ("F178", "definition", "En regel som er lik for alle, kan være indirekte diskriminering når den stiller noen dårligere på grunn av nedsatt funksjonsevne.", "Likestillings- og diskrimineringsloven § 8"),
])

FACTS, TOPICS = [], {}
for _seg, _rows in _ROWS.items():
    for _topic, _fid, _typ, _text, _tag in _rows:
        FACTS.append((_fid, _seg, _typ, _text, _tag))
        TOPICS[_fid] = _topic
