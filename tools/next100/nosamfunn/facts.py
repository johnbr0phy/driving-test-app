# Fact sheet for nosamfunn. Facts are in Bokmål, as the bank is. Source tags are explained in sources.md:
# "SK <tema>/<side>" is samfunnskunnskap.no, the pensum HK-dir sets both tests from.
# Ids are fixed: a cut fact's id is never used again.
G = [
# ---------------------------------------------------------------- UTD
("UTD", "grunnskole", [
 ("F002", "number", "Barn begynner på skolen i august det året de fyller seks år.", "SK skole/grunnskole"),
 ("F003", "number", "Barnetrinnet er 1. til 7. trinn, og ungdomstrinnet er 8. til 10. trinn.", "SK skole/grunnskole"),
 ("F004", "rule", "Elevene får ikke tallkarakterer på barnetrinnet; de får karakterer først på ungdomstrinnet.", "SK skole/grunnskole"),
 ("F005", "rule", "Karakterskalaen på ungdomstrinnet går fra 1 til 6, der 6 er den beste karakteren.", "SK skole/grunnskole"),
 ("F006", "rule", "Elever i grunnskolen flyttes automatisk opp til neste trinn; ingen må gå et trinn om igjen på grunn av svake resultater.", "SK skole/grunnskole"),
 ("F007", "role", "Læreplanene for skolen er de samme i hele landet, uansett hvilken kommune eleven bor i.", "SK skole/grunnskole"),
 ("F008", "number", "Foreldre, elev og lærer skal ha samtale om elevens utvikling minst to ganger i året.", "SK skole/samarbeid hjem-skole"),
]),
("UTD", "barnehage og SFO", [
 ("F009", "role", "Det er kommunen som betaler store deler av kostnaden ved en barnehageplass; foreldrene betaler resten.", "SK skole/barnehage"),
 ("F010", "role", "Det er Stortinget som fastsetter makspris for foreldrebetaling i barnehagen.", "SK skole/barnehage"),
 ("F012", "rule", "Skolefritidsordningen (SFO) er frivillig, i motsetning til grunnskolen, som er pliktig.", "SK ny i Norge/et liv i Norge"),
]),
("UTD", "videregående, høyere og voksenopplæring", [
 ("F013", "rule", "Yrkesfaglig utdanning på videregående fører til fagbrev når utdanningen er fullført.", "SK skole/videregående og høyere"),
 ("F016", "role", "Lånekassen gir stipend og lån til elever og studenter.", "SK skole/videregående og høyere"),
 ("F018", "role", "Kommunen har ansvaret for grunnskoleopplæring for voksne, mens fylkeskommunen har ansvaret for videregående opplæring for voksne.", "SK skole/opplæring for voksne"),
 ("F019", "definition", "Realkompetansevurdering betyr at det en person kan fra arbeid og livserfaring, blir vurdert opp mot fastsatte krav.", "SK skole/opplæring for voksne"),
]),
# ---------------------------------------------------------------- ARB
("ARB", "fagforeninger og HMS", [
 ("F021", "role", "Verneombudet representerer de ansatte i saker om helse, miljø og sikkerhet.", "SK arbeidsliv/fagforeninger"),
 ("F023", "rule", "Lover om arbeidslivet gjelder alle, mens tariffavtaler gjelder de bransjene og partene som har inngått dem.", "SK arbeidsliv/lover og regler"),
]),
("ARB", "arbeidstid og ferie", [
 ("F024", "number", "Etter arbeidsmiljøloven er den alminnelige arbeidstiden høyst 40 timer i løpet av sju dager.", "Aml. kap. 10, 10-4"),
 ("F025", "number", "Etter arbeidsmiljøloven er den alminnelige arbeidstiden høyst ni timer i løpet av 24 timer.", "Aml. kap. 10, 10-4"),
 ("F026", "number", "Etter arbeidsmiljøloven skal overtidstillegget være minst 40 prosent av timelønnen.", "Aml. kap. 10, 10-6"),
 ("F027", "number", "Etter arbeidsmiljøloven skal en arbeidstaker normalt ha minst 11 timer sammenhengende fri mellom to arbeidsdager.", "Aml. kap. 10, 10-8"),
 ("F028", "number", "Etter ferieloven har arbeidstakere rett til fire uker og én dag ferie hvert år.", "SK arbeidsliv/lover og regler"),
 ("F029", "rule", "Størrelsen på feriepengene avhenger av hva arbeidstakeren tjente året før.", "SK arbeidsliv/lover og regler"),
]),
("ARB", "ansettelse og oppsigelse", [
 ("F030", "number", "Etter arbeidsmiljøloven kan prøvetid avtales for inntil seks måneder.", "Aml. kap. 15, 15-6"),
 ("F031", "number", "Når ikke annet er avtalt, er oppsigelsesfristen etter arbeidsmiljøloven én måned for en vanlig ansettelse under fem år.", "Aml. kap. 15, 15-3"),
 ("F032", "number", "I avtalt prøvetid er oppsigelsesfristen etter arbeidsmiljøloven 14 dager når ikke annet er avtalt.", "Aml. kap. 15, 15-3"),
 ("F033", "rule", "Oppsigelsesfristen på én måned løper fra den første dagen i måneden etter at oppsigelsen ble gitt.", "Aml. kap. 15, 15-3"),
 ("F034", "number", "En arbeidstaker som er syk, er vernet mot oppsigelse på grunn av sykdommen de første 12 månedene.", "Aml. kap. 15, 15-8"),
]),
("ARB", "lønn og skatt", [
 ("F037", "definition", "Progressiv skatt betyr at skatteprosenten øker når inntekten øker.", "SK arbeidsliv"),
 ("F038", "sequence", "Arbeidsgiveren trekker skatten før lønnen utbetales og overfører den til det offentlige.", "SK arbeidsliv/lønn og skatt"),
 ("F039", "role", "Det er arbeidstakeren selv som må endre skattekortet når inntekten endrer seg.", "SK arbeidsliv/lønn og skatt"),
 ("F041", "rule", "Ved svart arbeid kan både arbeidsgiveren og arbeidstakeren straffes.", "SK arbeidsliv/lønn og skatt"),
]),
("ARB", "Nav og arbeidsmarkedet", [
 ("F042", "role", "Nav forvalter trygdeordninger som sykepenger, dagpenger og alderspensjon.", "SK arbeidsliv/velferdsstaten"),
 ("F043", "condition", "Dagpenger er penger fra Nav til den som har mistet arbeidsinntekt fordi han eller hun er arbeidsledig.", "SK arbeidsliv/lønn og skatt; SK arbeidsliv/velferdsstaten"),
 ("F044", "rule", "De fleste jobbene i Norge i dag finnes i serviceyrkene, for eksempel i helse, skole og handel.", "SK arbeidsliv/arbeidsmarkedet"),
]),
# ---------------------------------------------------------------- FAM
("FAM", "ekteskap og samboerskap", [
 ("F045", "number", "To personer av samme kjønn har kunnet gifte seg i Norge siden 2009.", "SK familieliv/ekteskap og familie"),
 ("F046", "number", "Hovedregelen er at ektefeller må ha vært separert i ett år før de kan få skilsmisse.", "SK familieliv/ekteskap og familie"),
 ("F047", "condition", "Ved vold eller tvangsekteskap kan en ektefelle få skilsmisse uten å være separert først.", "SK familieliv/ekteskap og familie"),
 ("F048", "rule", "Ektefeller har plikt til å forsørge hverandre.", "SK familieliv/ekteskap og familie"),
 ("F049", "rule", "Samboere har ikke automatisk de samme økonomiske rettighetene overfor hverandre som ektefeller.", "SK familieliv/ekteskap og familie"),
 ("F050", "condition", "For barn født i Norge fra 2020 får foreldrene som utgangspunkt felles foreldreansvar, også når de ikke bor sammen.", "SK familieliv/ekteskap og familie"),
]),
("FAM", "barn og barnevern", [
 ("F053", "rule", "Foreldre har plikt til å forsørge barnet til det fyller 18 år.", "SK familieliv/barn og unges rettigheter"),
 ("F054", "rule", "Forbudet mot å slå barn gjelder også foreldrene og også som ledd i oppdragelsen.", "SK familieliv/barn og unges rettigheter; Lovvedtak 126 (2024-2025)"),
 ("F055", "role", "Barneverntjenesten er kommunens ansvar og finnes i alle kommuner.", "SK familieliv/barnevernet"),
 ("F058", "number", "Alarmtelefonen for barn og unge har nummeret 116 111.", "SK familieliv/barnevernet"),
]),
("FAM", "retten til et fritt liv", [
 ("F059", "number", "Å tvinge noen til å gifte seg kan straffes med fengsel i inntil seks år.", "SK fritt liv/tvangsekteskap"),
 ("F060", "definition", "I et arrangert ekteskap hjelper familien med å finne ektefelle, men begge parter sier frivillig ja.", "SK fritt liv/tvangsekteskap"),
 ("F062", "rule", "Det er straffbart å ta med en jente fra Norge til utlandet for å få henne kjønnslemlestet der.", "SK fritt liv/kjønnslemlestelse"),
 ("F063", "rule", "Forbudet mot kjønnslemlestelse gjelder også når jenta eller kvinnen selv har sagt ja.", "SK fritt liv/kjønnslemlestelse"),
 ("F064", "definition", "Avvergelsesplikt betyr plikt til å prøve å hindre at en alvorlig straffbar handling, som kjønnslemlestelse, skjer.", "SK fritt liv/kjønnslemlestelse"),
]),
# ---------------------------------------------------------------- HEL
("HEL", "lege og sykehus", [
 ("F066", "sequence", "Den som trenger time hos en legespesialist, må som hovedregel først få henvisning fra fastlegen.", "SK helse/helsetjenester"),
 ("F067", "number", "Hovedregelen er at man kan bytte fastlege inntil to ganger i året. Grensen gjelder ikke når man bytter fordi man flytter, eller fordi fastlegen reduserer listen sin.", "SK helse/helsetjenester"),
 ("F068", "number", "Legevakten har telefonnummeret 116 117.", "SK helse/helsetjenester"),
 ("F069", "number", "Det medisinske nødnummeret i Norge er 113.", "SK helse/helsetjenester"),
 ("F070", "rule", "Pasienten betaler ikke egenandel for å være innlagt på offentlig sykehus.", "SK helse/helsetjenester"),
 ("F071", "definition", "Poliklinisk behandling er behandling på sykehus uten at pasienten blir innlagt.", "SK helse/helsetjenester"),
]),
("HEL", "egenandel, resept og taushetsplikt", [
 ("F072", "number", "Barn under 16 år betaler ikke egenandel hos legen.", "SK helse/helsetjenester"),
 ("F073", "condition", "Frikort for helsetjenester får den som har betalt egenandeler opp til et fastsatt beløp i løpet av et kalenderår.", "SK helse/helsetjenester"),
 ("F074", "condition", "Blå resept gjelder medisiner ved alvorlig og langvarig sykdom, og pasienten betaler bare en egenandel.", "SK helse/helsetjenester"),
 ("F075", "rule", "Helsepersonellets taushetsplikt gjelder også overfor pasientens nærmeste familie.", "SK helse/helsetjenester"),
 ("F076", "rule", "Pasienten betaler ikke selv for tolken når det trengs tolk hos legen.", "SK helse/helsetjenester"),
]),
("HEL", "barn, svangerskap og tannhelse", [
 ("F077", "role", "Helsestasjonen har ansvaret for de jevnlige helsekontrollene av barn før skolestart.", "SK helse/familieplanlegging"),
 ("F079", "number", "Etter abortloven kan kvinnen selv bestemme om hun vil ta abort til og med uke 18 i svangerskapet.", "SK helse/familieplanlegging; SK historie/det moderne Norge"),
 ("F080", "rule", "Voksne flest betaler selv for vanlig tannbehandling, i motsetning til barn, som får den dekket av det offentlige.", "SK helse/tannhelse"),
]),
("HEL", "økonomi og bolig", [
 ("F081", "definition", "Avdrag er den delen av lånet som betales tilbake, mens renter er prisen for å låne pengene.", "SK økonomi/personlig økonomi"),
 ("F082", "rule", "Barnetrygden er like stor uansett hva foreldrene tjener.", "SK ny i Norge/et liv i Norge"),
 ("F083", "condition", "Den som kjøper bolig i et borettslag, kjøper en andel som gir enerett til å bruke boligen.", "SK økonomi/bolig"),
 ("F085", "rule", "Det er vanligst i Norge å eie boligen sin, ikke å leie den.", "SK økonomi/bolig"),
]),
# ---------------------------------------------------------------- NOR
("NOR", "geografi", [
 ("F086", "sign", "Norge har landegrense til Sverige, Finland og Russland.", "SK dette er Norge/fakta om Norge"),
 ("F087", "sign", "Mjøsa er den største innsjøen i Norge.", "SK dette er Norge/fakta om Norge"),
 ("F088", "sign", "Glomma er den lengste elva i Norge.", "SK dette er Norge/fakta om Norge"),
 ("F089", "sign", "Sognefjorden er den lengste fjorden i Norge.", "SK dette er Norge/fakta om Norge"),
 ("F090", "sign", "Jostedalsbreen er den største isbreen på fastlandet i Norge.", "SK dette er Norge/fakta om Norge"),
 ("F091", "number", "Norge er delt inn i 15 fylker.", "SK dette er Norge/fakta om Norge"),
 ("F092", "rule", "Golfstrømmen gjør klimaet i Norge mildere enn det ellers ville vært så langt mot nord.", "SK dette er Norge/fakta om Norge"),
 ("F093", "sign", "Bergen er den nest største byen i Norge.", "SK dette er Norge/fakta om Norge"),
 ("F094", "sign", "Østlandet er den landsdelen der det bor flest mennesker.", "SK dette er Norge/fakta om Norge"),
]),
("NOR", "språk, konge og flagg", [
 ("F095", "rule", "Norsk har to offisielle skriftspråk: bokmål og nynorsk.", "SK dette er Norge/fakta om Norge"),
 ("F096", "rule", "Samisk er offisielt språk i Norge ved siden av norsk.", "SK dette er Norge/fakta om Norge; SK historie/1814 til 1905"),
 ("F097", "number", "Stortinget vedtok det norske flagget i 1821.", "Stortinget, Historikk"),
]),
("NOR", "merkedager", [
 ("F098", "rule", "17. mai feirer nordmenn at landet fikk sin egen grunnlov i 1814.", "SK dette er Norge/merke- og helligdager"),
 ("F099", "number", "Samefolkets dag er 6. februar.", "SK dette er Norge/merke- og helligdager"),
 ("F100", "rule", "1. mai er arbeidernes dag og offentlig fridag i Norge.", "SK dette er Norge/merke- og helligdager"),
 ("F101", "rule", "8. mars, kvinnedagen, markeres i Norge, men er ikke en offentlig fridag.", "SK dette er Norge/merke- og helligdager"),
 ("F102", "rule", "Den viktigste julefeiringen i Norge, med julemiddag og gaver, er om kvelden 24. desember.", "SK dette er Norge/merke- og helligdager"),
 ("F103", "rule", "Kristi himmelfartsdag er alltid på en torsdag og er en fridag for mange.", "SK dette er Norge/merke- og helligdager"),
]),
("NOR", "samer, minoriteter og religion", [
 ("F104", "definition", "Samene har status som urfolk i Norge.", "SK dette er Norge/samene"),
 ("F105", "sign", "Samene bor tradisjonelt i fire land: Norge, Sverige, Finland og Russland.", "SK dette er Norge/samene"),
 ("F106", "number", "Sametinget i Norge ble åpnet i 1989.", "SK dette er Norge/samene"),
 ("F107", "definition", "Kofte er navnet på samenes folkedrakt.", "SK dette er Norge/samene"),
 ("F108", "definition", "Kvener, jøder, skogfinner, romer og romanifolk/tatere er nasjonale minoriteter i Norge fordi de har lang tilknytning til landet.", "SK dette er Norge/minoritet og majoritet"),
 ("F110", "number", "Fra fylte 15 år kan man selv melde seg inn i eller ut av et trossamfunn.", "SK demokrati/rettigheter og plikter"),
 ("F111", "rule", "Staten gir økonomisk støtte også til andre tros- og livssynssamfunn enn Den norske kirke.", "SK dette er Norge/religion og livssyn; Grunnloven, 16"),
]),
("NOR", "natur, ressurser og dugnad", [
 ("F112", "number", "Etter allemannsretten må et telt stå minst 150 meter fra nærmeste hus eller hytte.", "SK bærekraft/natur og naturressurser"),
 ("F113", "number", "Hovedregelen etter allemannsretten er at man kan telte inntil to døgn på samme sted uten å spørre grunneieren. På høyfjellet og langt fra bebyggelse kan man være lenger.", "SK bærekraft/natur og naturressurser"),
 ("F114", "number", "Det generelle forbudet mot å tenne bål i eller nær skogen gjelder fra 15. april til 15. september.", "SK bærekraft/natur og naturressurser"),
 ("F115", "rule", "Allemannsretten lar folk plukke bær og sopp i utmark, men for å fiske i elver og innsjøer må man som regel kjøpe fiskekort.", "SK bærekraft/natur og naturressurser"),
 ("F116", "rule", "Vannkraft gjør det mulig for Norge å produsere store mengder metall, særlig aluminium.", "SK bærekraft/natur og naturressurser"),
 ("F117", "definition", "Dugnad er frivillig arbeid uten lønn som folk gjør sammen.", "SK fritid/dugnad"),
]),
# ---------------------------------------------------------------- HIS
("HIS", "vikingtid og middelalder", [
 ("F119", "role", "Harald Hårfagre regnes som den første kongen over hele Norge.", "SK historie/de første nordmenn"),
 ("F120", "number", "Slaget på Stiklestad sto i 1030.", "SK historie/de første nordmenn"),
 ("F121", "role", "Olav Haraldsson falt i slaget på Stiklestad og ble senere regnet som helgen.", "SK historie/middelalder og unionstid"),
 ("F122", "number", "Magnus Lagabøtes landslov fra 1274 var den første loven som gjaldt for hele Norge.", "Stortinget, landslovjubileet"),
 ("F123", "number", "Svartedauden rammet Norge på midten av 1300-tallet.", "SK historie/middelalder og unionstid"),
]),
("HIS", "unionen med Danmark", [
 ("F124", "number", "Fra 1397 var Norge, Danmark og Sverige i union med felles konge.", "SK historie/middelalder og unionstid"),
 ("F125", "rule", "Norge var i union med Danmark fram til 1814.", "SK historie/middelalder og unionstid"),
 ("F126", "rule", "Skriftspråket i Norge var dansk i flere hundre år på grunn av unionen med Danmark.", "SK historie/1814 til 1905"),
 ("F127", "condition", "Norge ble protestantisk da den danske kongen gikk over til Martin Luthers lære.", "SK historie/middelalder og unionstid"),
]),
("HIS", "1814", [
 ("F128", "sign", "Grunnloven ble laget på Eidsvoll våren 1814.", "SK historie/1814 til 1905"),
 ("F129", "condition", "Danmark måtte gi fra seg Norge til Sverige fordi Danmark-Norge hadde stått på Frankrikes side i Napoleonskrigene.", "SK historie/1814 til 1905"),
 ("F130", "rule", "I unionen med Sverige beholdt Norge sin egen grunnlov og sitt eget storting.", "SK historie/1814 til 1905"),
 ("F131", "role", "I unionstiden 1814 til 1905 ble Norges utenrikspolitikk styrt fra Sverige.", "SK historie/1814 til 1905"),
]),
("HIS", "1800-tallet og 1905", [
 ("F132", "role", "Ivar Aasen laget grunnlaget for nynorsk ved å samle inn norske dialekter.", "SK historie/1814 til 1905"),
 ("F133", "sign", "De fleste nordmenn som utvandret mellom 1850 og 1920, dro til Amerika.", "SK historie/1814 til 1905"),
 ("F134", "number", "Parlamentarismen fikk sitt gjennombrudd i Norge i 1884.", "Stortinget, milepæler"),
 ("F135", "number", "Stortinget erklærte unionen med Sverige oppløst 7. juni 1905.", "SK historie/1814 til 1905; Stortinget, unionen med Sverige"),
 ("F136", "role", "Den danske prins Carl ble valgt til norsk konge i 1905 og tok navnet Haakon 7.", "SK historie/1814 til 1905"),
 ("F137", "rule", "I en folkeavstemning i 1905 valgte velgerne at Norge skulle være monarki.", "SK historie/1814 til 1905"),
 ("F138", "number", "Menn fikk allmenn stemmerett ved stortingsvalg i 1898.", "SK demokrati/valg; Stortinget, milepæler"),
 ("F139", "number", "Kvinner fikk allmenn stemmerett ved stortingsvalg i 1913.", "SK demokrati/valg; Stortinget, milepæler"),
]),
("HIS", "verdenskrigene", [
 ("F140", "rule", "Norge deltok ikke som krigførende land i første verdenskrig.", "SK historie/verdenskrigene"),
 ("F141", "number", "Tyske styrker angrep Norge 9. april 1940.", "SK historie/verdenskrigene"),
 ("F142", "sign", "Kongen og regjeringen flyktet til England under okkupasjonen og fortsatte kampen derfra.", "SK historie/verdenskrigene"),
 ("F143", "role", "Vidkun Quisling ledet den tyskvennlige regjeringen i Norge under krigen.", "SK historie/verdenskrigene"),
 ("F144", "sign", "Finnmark og Nord-Troms ble brent av tyskerne mot slutten av andre verdenskrig.", "SK historie/verdenskrigene"),
 ("F145", "rule", "8. mai markeres frigjøringen av Norge i 1945.", "SK historie (merkedager); SK historie/verdenskrigene"),
]),
("HIS", "etter 1945", [
 ("F146", "number", "Olje ble funnet i Nordsjøen for første gang på slutten av 1960-tallet.", "SK historie/det moderne Norge; SK bærekraft/natur"),
 ("F147", "rule", "Oljeressursene er offentlig eid; private selskaper får bare rett til å lete og utvinne i avgrensede områder og tidsrom.", "SK historie/det moderne Norge"),
 ("F148", "number", "Norge har hatt folkeavstemning om medlemskap i EU to ganger, i 1972 og 1994.", "SK historie/det moderne Norge"),
 ("F149", "rule", "Norge er med i EØS, men er ikke medlem av EU.", "SK historie/det moderne Norge"),
]),
# ---------------------------------------------------------------- DEM
("DEM", "Stortinget", [
 ("F150", "number", "Stortinget har 169 representanter.", "SK demokrati/demokratiet i Norge; Grunnloven, 57"),
 ("F151", "role", "Det er Stortinget som vedtar statsbudsjettet.", "SK demokrati/demokratiet i Norge; Stortinget, budsjettarbeidet"),
 ("F153", "role", "Stortinget kontrollerer regjeringen og statsforvaltningen.", "SK demokrati/demokratiet i Norge"),
 ("F154", "number", "En endring i Grunnloven krever to tredjedels flertall i Stortinget.", "Grunnloven, 121"),
 ("F155", "sequence", "Et forslag om å endre Grunnloven kan først vedtas etter at det har vært et nytt stortingsvalg.", "Grunnloven, 121; Stortinget, lovarbeidet"),
]),
("DEM", "regjering og konge", [
 ("F157", "role", "Regjeringen er den utøvende makten og setter Stortingets vedtak ut i livet.", "SK demokrati/demokratiet i Norge"),
 ("F158", "role", "Regjeringen består av statsministeren og statsrådene.", "SK demokrati/demokratiet i Norge"),
 ("F159", "rule", "Regjeringen må gå av hvis et flertall på Stortinget vedtar mistillit til den.", "Stortinget, parlamentarismen; Grunnloven, 15"),
 ("F160", "definition", "Statsråd er navnet på regjeringens møte med kongen, som vanligvis holdes hver fredag.", "SK demokrati/demokratiet i Norge"),
 ("F161", "rule", "Verken regjeringen eller kongen kan oppløse Stortinget og skrive ut nyvalg før de fire årene er gått.", "Stortinget, parlamentarismen"),
]),
("DEM", "domstoler og maktfordeling", [
 ("F163", "definition", "En meddommer er en vanlig borger uten krav om juridisk utdanning som er med og dømmer i straffesaker.", "Domstol.no, meddommer"),
 ("F164", "rule", "Stemmen til en meddommer teller like mye som stemmen til en fagdommer.", "Domstol.no, meddommer"),
]),
("DEM", "stat, fylke og kommune", [
 ("F166", "role", "Fylkeskommunen har ansvaret for de videregående skolene.", "SK demokrati/demokratiet i Norge"),
 ("F167", "role", "Kommunen har ansvaret for grunnskoler og barnehager.", "SK demokrati/demokratiet i Norge"),
 ("F168", "role", "Staten har ansvaret for sykehusene.", "SK demokrati/demokratiet i Norge"),
 ("F169", "role", "Kommunen har ansvaret for eldreomsorgen.", "SK demokrati/demokratiet i Norge"),
]),
("DEM", "valg", [
 ("F170", "number", "Det er stortingsvalg hvert fjerde år.", "SK demokrati/demokratiet i Norge; Grunnloven, 54"),
 ("F171", "sequence", "Lokalvalg holdes midt mellom stortingsvalgene, slik at det er valg i Norge annethvert år.", "SK demokrati/valg"),
 ("F172", "condition", "Bare norske statsborgere kan stemme ved stortingsvalg.", "SK demokrati/valg; Grunnloven, 50"),
 ("F173", "condition", "Den som fyller 18 år i løpet av valgåret, har stemmerett ved stortingsvalg selv om fødselsdagen kommer etter valgdagen.", "Grunnloven, 50; Stortinget, stortingsvalg"),
 ("F174", "number", "Sperregrensen for å få utjevningsmandater ved stortingsvalg er fire prosent av stemmene i hele landet.", "Stortinget, stortingsvalg; Grunnloven, 59"),
 ("F175", "rule", "Et parti under sperregrensen kan likevel få distriktsmandater på Stortinget.", "Stortinget, stortingsvalg"),
]),
("DEM", "menneskerettigheter", [
 ("F176", "number", "FNs verdenserklæring om menneskerettigheter ble vedtatt i 1948.", "SK demokrati/menneskerettigheter"),
 ("F178", "rule", "Grunnloven forbyr dødsstraff.", "Grunnloven, 93"),
 ("F180", "rule", "Etter Grunnloven kan ingen lov gis tilbakevirkende kraft.", "Grunnloven, 97"),
]),
]
FACTS, TOPICS = [], {}
for _seg, _topic, _rows in G:
    for _id, _t, _f, _s in _rows:
        FACTS.append((_id, _seg, _t, _f, _s))
        TOPICS[_id] = _topic
