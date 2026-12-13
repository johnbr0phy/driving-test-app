"""Fact sheet for attheorie (Austria, Führerschein Klasse B theory test: Basismodul GW and Modul B), in German.

Source tags: StVO = Straßenverkehrsordnung 1960, KFG = Kraftfahrgesetz 1967, FSG = Führerscheingesetz,
EisbKrV = Eisenbahnkreuzungsverordnung 2012, KDV/oe.gv.at = oesterreich.gv.at page on tyre tread
(legal basis § 4 KDV). Full entries in sources.md.
Ids are fixed: a cut fact leaves a gap, and a new fact takes the next free number.
"""
_ROWS = {}


def _add(segment, topic, rows):
    _ROWS.setdefault(segment, []).extend((topic, *r) for r in rows)


# --- Verkehrszeichen, Lichtzeichen und Bodenmarkierungen -----------------------------------
_add("ZEI", "Vorschriftszeichen", [
    ("F001", "sign", "Beim Zeichen „Fahrverbot (in beiden Richtungen)“ ist das Schieben eines Fahrrads erlaubt.", "StVO § 52 lit. a Z 1"),
    ("F002", "sign", "Die Zeichen „Einbiegen nach links verboten“ und „Einbiegen nach rechts verboten“ gelten nur für die nächste Kreuzung nach dem Zeichen.", "StVO § 52 lit. a Z 3a und 3b"),
    ("F003", "sign", "Das Zeichen „Überholen verboten“ verbietet nur das Überholen mehrspuriger Kraftfahrzeuge, ein Radfahrer oder ein einspuriges Motorrad darf trotzdem links überholt werden.", "StVO § 52 lit. a Z 4a; § 16 Abs. 2 lit. a"),
    ("F005", "sign", "Das Fahrverbotszeichen mit dem Pkw-Symbol gilt für Kraftfahrzeuge außer einspurigen Motorrädern.", "StVO § 52 lit. a Z 6a"),
    ("F007", "sign", "Das Zeichen „Ende der Überholverbote und Geschwindigkeitsbeschränkungen“ hebt alle durch Zeichen angeordneten Überholverbote und Geschwindigkeitsbeschränkungen zugleich auf.", "StVO § 52 lit. a Z 11"),
    ("F008", "sign", "Die Zahl auf einem runden blauen Gebotszeichen ist eine vorgeschriebene Mindestgeschwindigkeit, keine Höchstgeschwindigkeit.", "StVO § 52 lit. b Z 19"),
    ("F009", "number", "Das Zeichen „Schneeketten vorgeschrieben“ verlangt Schneeketten auf mindestens zwei Antriebsrädern.", "StVO § 52 lit. b Z 22"),
    ("F010", "sign", "Ein Halte- und Parkverbotszeichen gilt nur für die Straßenseite, auf der es aufgestellt ist.", "StVO § 52 lit. a Z 13a und 13b"),
    ("F011", "sign", "Die Zusatztafel „AUSGENOMMEN ZUSTELLDIENSTE“ erlaubt im Halteverbot das kurze Halten zum raschen Auf- oder Abladen kleiner Warenmengen.", "StVO § 52 lit. a Z 13b"),
])
_add("ZEI", "Lichtzeichen", [
    ("F012", "rule", "Gelbes, nicht blinkendes Licht bedeutet „Halt“, weitergefahren wird nur, wenn ein sicheres Anhalten nicht mehr möglich ist.", "StVO § 38"),
    ("F013", "sequence", "Bei Gelb oder Rot wird vor der Haltelinie angehalten, fehlt sie, vor dem Schutzweg oder der Radfahrerüberfahrt, an einer Kreuzung ohne beides vor der Kreuzung, sonst vor dem Lichtzeichen.", "StVO § 38 Abs. 1"),
    ("F015", "sequence", "Rotes und gelbes Licht gemeinsam bedeuten weiterhin „Halt“ und kündigen grünes Licht an.", "StVO § 38"),
    ("F016", "number", "Grünes Licht endet mit viermaligem grünem Blinken.", "StVO § 38"),
    ("F019", "rule", "Rechtsabbiegen bei Rot ist in Österreich nur Radfahrern an Kreuzungen mit entsprechender Zusatztafel nach dem Anhalten erlaubt, Pkw-Lenkern nie.", "StVO § 38"),
])
_add("ZEI", "Bodenmarkierungen", [
    ("F021", "rule", "Eine Sperrfläche darf nicht befahren werden, und auf ihr ist auch das Halten verboten.", "StVO § 9; § 24"),
    ("F022", "sign", "Eine gelbe durchgehende Linie am Fahrbahnrand bedeutet Halteverbot.", "StVO § 24"),
    ("F023", "sign", "Eine gelbe unterbrochene Linie am Fahrbahnrand bedeutet Parkverbot, kurzes Halten ist dort erlaubt.", "StVO § 24"),
    ("F024", "sign", "Eine gelbe Zickzacklinie am Fahrbahnrand kennzeichnet ein Parkverbot.", "StVO § 24 Abs. 3 lit. a"),
    ("F204", "condition", "Bei einer Sperrlinie neben einer Leitlinie gilt die Sperrlinie nur, wenn sie dem eigenen Fahrstreifen näher liegt.", "StVO § 9 Abs. 1"),
    ("F205", "rule", "Wer sich vor einer Kreuzung falsch eingeordnet hat, muss trotzdem in die Richtung des Pfeils auf seinem Fahrstreifen weiterfahren.", "StVO § 9 Abs. 7"),
    ("F206", "condition", "Sind vorübergehende Bodenmarkierungen angebracht, etwa bei einer Baustelle, gelten nur diese.", "StVO § 9; § 55 Abs. 6"),
])

# --- Vorrang, Kreuzungen und Eisenbahnkreuzungen -------------------------------------------
_add("VOR", "Vorrangregeln und Kreuzungen", [
    ("F030", "condition", "An einer Kreuzung ohne Vorrangregelung haben Schienenfahrzeuge auch dann Vorrang, wenn sie von links kommen.", "StVO § 19"),
    ("F031", "condition", "Wer aus einer Hauszufahrt, von einem Parkplatz oder von einer Nebenfahrbahn auf die Straße fährt, hat Wartepflicht, auch gegenüber Fahrzeugen von links.", "StVO § 19"),
    ("F032", "condition", "Wer eine Wohnstraße verlässt, muss dem Fahrzeugverkehr außerhalb der Wohnstraße den Vorrang geben.", "StVO § 76b"),
    ("F034", "role", "Wer nach links abbiegt, muss entgegenkommenden Fahrzeugen, die geradeaus fahren oder rechts abbiegen, den Vorrang geben, auch bei Grün.", "StVO § 19; § 38"),
    ("F035", "rule", "Bei „Vorrang geben“ muss nur angehalten werden, wenn es der Querverkehr erfordert, bei „Halt“ immer.", "StVO § 52 lit. c Z 23 und 24"),
    ("F037", "role", "Beim Zeichen „Wartepflicht bei Gegenverkehr“ muss der Lenker in Richtung des roten Pfeils bei Gegenverkehr warten.", "StVO § 52 lit. a Z 5"),
    ("F038", "rule", "Wer auf einer Vorrangstraße fährt, hat an jeder Kreuzung Vorrang, bis das Zeichen „Ende der Vorrangstraße“ kommt.", "StVO § 52 lit. c Z 25a und 25b"),
    ("F040", "condition", "Fußgängern, die erkennbar einen Schutzweg benützen wollen, muss das ungehinderte Überqueren ermöglicht werden, auch wenn sie noch am Gehsteig stehen.", "StVO § 9"),
    ("F210", "role", "Radfahrern, die eine Radfahrerüberfahrt benützen oder erkennbar benützen wollen, muss das ungehinderte Überqueren ermöglicht werden.", "StVO § 9 Abs. 2"),
    ("F224", "condition", "Bringt ein Vorrangberechtigter sein Fahrzeug aus welchem Grund auch immer zum Stillstand, gilt das als Verzicht auf den Vorrang, außer bei einem Schienenfahrzeug, das in einer Haltestelle hält.", "StVO § 19 Abs. 8"),
    ("F225", "condition", "Zeigt eine Zusatztafel einen besonderen Verlauf der Straße mit Vorrang, haben die Fahrzeuge auf diesem Straßenzug Vorrang, auch wenn sie ihn verlassen, und zwischen den übrigen Fahrzeugen gilt der Rechtsvorrang.", "StVO § 19 Abs. 4"),
])
_add("VOR", "Einsatzfahrzeuge und Schienenfahrzeuge", [
    ("F041", "condition", "Einem Einsatzfahrzeug muss Platz gemacht werden, wenn es Blaulicht und Folgetonhorn gemeinsam verwendet.", "StVO § 26"),
    ("F045", "rule", "Gleise dürfen nicht unmittelbar vor oder unmittelbar nach dem Vorbeifahren eines Schienenfahrzeugs überquert werden.", "StVO § 28"),
])
_add("VOR", "Eisenbahnkreuzungen", [
    ("F047", "sequence", "Muss vor einer Eisenbahnkreuzung angehalten werden, hält man vor der Haltelinie, fehlt sie, vor dem letzten Andreaskreuz oder dem letzten Lichtzeichen vor der Eisenbahnkreuzung, sonst vor dem Schranken.", "EisbKrV § 97 Abs. 4 idF BGBl. II Nr. 235/2026"),
    ("F048", "number", "Wo vor dem Andreaskreuz oder dem Lichtzeichen angehalten wird, bleiben mindestens 3 m bis zur nächstgelegenen Schiene frei.", "EisbKrV § 97 Abs. 4 idF BGBl. II Nr. 235/2026"),
    ("F050", "condition", "Nach dem Vorbeifahren eines Zuges darf die Eisenbahnkreuzung erst überquert werden, wenn kein zweiter Zug auf demselben oder einem anderen Gleis kommt.", "EisbKrV § 98"),
    ("F051", "condition", "Bei Nebel oder starkem Schneefall darf eine nur mit „Halt“ gesicherte Eisenbahnkreuzung nicht überquert werden, solange akustische Signale eines Zuges nicht wahrnehmbar wären.", "EisbKrV § 98"),
])

# --- Fahrordnung, Geschwindigkeit und Autobahn ---------------------------------------------
_add("FAH", "Fahrordnung und Fahrstreifen", [
    ("F060", "condition", "Im Ortsgebiet darf auf Fahrbahnen mit mehreren markierten Fahrstreifen in einer Richtung der Fahrstreifen frei gewählt werden, außerhalb gilt das Rechtsfahrgebot.", "StVO § 7"),
    ("F061", "sequence", "Endet ein Fahrstreifen, wechseln die am Weiterfahren gehinderten Fahrzeuge im Reißverschlusssystem abwechselnd hinter je einem Fahrzeug des durchgehenden Fahrstreifens auf diesen, also erst am Ende ihres Fahrstreifens.", "StVO § 11 Abs. 5"),
    ("F062", "rule", "Wer in einer Einbahnstraße links einbiegen will, ordnet sich am linken Fahrbahnrand ein.", "StVO § 12"),
    ("F063", "rule", "Nach rechts wird im kurzen Bogen eingebogen, nach links im weiten Bogen.", "StVO § 13"),
])
_add("FAH", "Geschwindigkeit, Abstand und Bremsen", [
    ("F064", "number", "Ohne Beschränkung durch Zeichen gilt im Ortsgebiet 50 km/h, auf Freilandstraßen 100 km/h und auf Autobahnen 130 km/h.", "StVO § 20"),
    ("F067", "condition", "Funktionieren die Bremsleuchten nicht, zeigt der Lenker das Verlangsamen durch Hochheben eines Armes an.", "StVO § 21"),
])
_add("FAH", "Wohnstraße und Begegnungszone", [
    ("F068", "number", "In einer Wohnstraße darf nur mit Schrittgeschwindigkeit gefahren werden.", "StVO § 76b"),
    ("F069", "rule", "In einer Wohnstraße ist der Fahrzeugverkehr verboten, ausgenommen sind der Fahrradverkehr, Fahrzeuge bestimmter Dienste wie Feuerwehr oder Müllabfuhr im Dienst und das Zu- und Abfahren, mit dem Pkw darf also nicht durchgefahren werden.", "StVO § 76b Abs. 1"),
    ("F070", "number", "In einer Begegnungszone gilt höchstens 20 km/h, außer die Behörde hat 30 km/h verordnet.", "StVO § 76c"),
])
_add("FAH", "Autobahn und Tunnel", [
    ("F071", "number", "Auf der Autobahn dürfen nur Fahrzeuge fahren, deren Bauartgeschwindigkeit mindestens 60 km/h beträgt.", "StVO § 46"),
    ("F072", "condition", "Der Pannenstreifen darf nur zum Halten bei einer Panne, zum Einordnen nach dem Beschleunigen, zum Bilden der Rettungsgasse oder bei entsprechenden Zeichen befahren werden.", "StVO § 46"),
    ("F073", "condition", "Kann ein liegengebliebenes Fahrzeug nicht bald weiterfahren, muss es die Autobahn bei der nächsten Ausfahrt verlassen.", "StVO § 46"),
    ("F075", "condition", "Eine Rettungsgasse wird gebildet, sobald der Verkehr auf einer Richtungsfahrbahn mit mindestens zwei Fahrstreifen stockt, nicht erst, wenn ein Einsatzfahrzeug kommt.", "StVO § 46"),
    ("F076", "rule", "Bei drei oder mehr Fahrstreifen liegt die Rettungsgasse zwischen dem ganz linken und dem daneben liegenden Fahrstreifen.", "StVO § 46"),
    ("F077", "rule", "Bei zwei Fahrstreifen liegt die Rettungsgasse in der Mitte, der linke Fahrstreifen weicht nach links und der rechte nach rechts aus.", "StVO § 46"),
    ("F078", "rule", "In Tunneln muss immer mit Abblendlicht gefahren werden, auch bei Tag und guter Beleuchtung.", "KFG § 99"),
    ("F079", "rule", "Wer in einem Tunnel anhalten muss, etwa im Stau, stellt den Motor ab.", "KFG § 102 Abs. 4"),
])

# --- Überholen und Vorbeifahren ------------------------------------------------------------
_add("UEB", "Überholen", [
    ("F090", "condition", "Rechts überholt wird ein Fahrzeug, dessen Lenker anzeigt, nach links einzubiegen, und sich links eingeordnet hat.", "StVO § 15 Abs. 2 lit. a"),
    ("F091", "condition", "Eine Straßenbahn wird rechts überholt, wenn der Platz reicht, in Einbahnstraßen darf sie auch links überholt werden.", "StVO § 15 Abs. 2 lit. b"),
    ("F092", "number", "Beim Überholen von Radfahrern hält ein Kraftfahrzeug im Ortsgebiet mindestens 1,5 m und außerhalb mindestens 2 m Seitenabstand.", "StVO § 15 Abs. 4"),
    ("F093", "condition", "Fährt das überholende Kraftfahrzeug höchstens 30 km/h, darf der Seitenabstand zu Radfahrern der Sicherheit entsprechend verringert werden.", "StVO § 15 Abs. 4"),
    ("F095", "condition", "Auf und unmittelbar vor einem Schutzweg darf nicht überholt werden, außer der Verkehr dort ist durch Lichtzeichen oder Armzeichen geregelt.", "StVO § 16 Abs. 1 lit. d"),
    ("F096", "condition", "Vor unübersichtlichen Kurven darf überholt werden, wenn eine Sperrlinie die Fahrbahn teilt und der Überholende sie nicht überfährt.", "StVO § 16 Abs. 2 lit. b"),
    ("F097", "condition", "An Kreuzungen ohne Ampel oder Verkehrsposten dürfen mehrspurige Fahrzeuge nicht überholt werden, außer man fährt auf der Vorrangstraße.", "StVO § 16 Abs. 2 lit. c"),
])
_add("UEB", "Vorbeifahren", [
    ("F099", "rule", "An einem Fahrzeug mit der gelbroten Kindertafel hinten und eingeschalteten Warnblink- und gelbroten Warnleuchten darf nicht vorbeigefahren werden.", "StVO § 17 Abs. 2a"),
    ("F100", "rule", "An Fahrzeugen, die vor einem Schutzweg anhalten, um Fußgänger queren zu lassen, darf nicht vorbeigefahren werden.", "StVO § 17 Abs. 3"),
    ("F101", "condition", "An einer Straßenbahn oder einem Linienbus in einer Haltestelle darf auf der Einstiegsseite erst vorbeigefahren werden, wenn alle Türen geschlossen sind und niemand mehr zum Fahrzeug geht.", "StVO § 17 Abs. 2"),
    ("F102", "number", "Ist das Vorbeifahren an einer haltenden Straßenbahn auf der Einstiegsseite erlaubt, dann nur mit Schrittgeschwindigkeit.", "StVO § 17 Abs. 2"),
])

# --- Halten, Parken, Unfall und Lenkerpflichten --------------------------------------------
_add("PFL", "Verhalten nach Unfällen", [
    ("F111", "condition", "Bei einem Unfall nur mit Sachschaden ist die Polizei nicht zu verständigen, wenn die Beteiligten einander Namen und Anschrift nachweisen.", "StVO § 4"),
    ("F222", "role", "Die Pflichten nach einem Unfall treffen jede Person, deren Verhalten am Unfallort mit dem Unfall ursächlich zusammenhängt, nicht nur die Lenker beschädigter Fahrzeuge.", "StVO § 4 Abs. 1"),
])
_add("PFL", "Halten und Parken", [
    ("F113", "number", "Vor einem Schutzweg ohne Ampelregelung ist das Halten auf 5 m verboten.", "StVO § 24 Abs. 1"),
    ("F114", "number", "Im Bereich von 5 m vom Schnittpunkt zweier Fahrbahnränder einer Kreuzung ist das Halten verboten.", "StVO § 24 Abs. 1 lit. d"),
    ("F115", "number", "Vor und nach dem Haltestellenzeichen eines öffentlichen Verkehrsmittels ist das Halten auf je 15 m während der Betriebszeit verboten.", "StVO § 24 Abs. 1 lit. e"),
    ("F116", "condition", "Im Halteverbot an einer Haltestelle eines Massenbeförderungsmittels darf zum Aus- oder Einsteigen kurz gehalten werden.", "StVO § 24 Abs. 2a"),
    ("F117", "condition", "Auf einer Vorrangstraße außerhalb des Ortsgebiets ist bei starkem Nebel das Halten verboten.", "StVO § 24"),
    ("F118", "condition", "Auf einer Vorrangstraße außerhalb des Ortsgebiets ist bei Dunkelheit das Parken verboten.", "StVO § 24"),
    ("F119", "rule", "Vor Haus- und Grundstückseinfahrten ist das Parken verboten, kurzes Halten aber erlaubt.", "StVO § 24"),
    ("F120", "number", "Auf Straßen mit Gegenverkehr darf nur geparkt werden, wenn zwei Fahrstreifen für den fließenden Verkehr frei bleiben.", "StVO § 24"),
    ("F121", "condition", "In einer Einbahnstraße darf links nur geparkt werden, wenn ein Fahrstreifen für den fließenden Verkehr frei bleibt.", "StVO § 24"),
    ("F122", "rule", "Vor einer Tankstelle, die von der Fahrbahn nicht baulich getrennt ist, ist das Parken verboten.", "StVO § 24"),
    ("F123", "number", "Wer auf einem Gehsteig parken darf, muss für Fußgänger mindestens 1,5 m Gehsteigbreite frei lassen.", "StVO § 23"),
    ("F124", "number", "Sehen Bodenmarkierungen das Aufstellen von Fahrzeugen auf dem Gehsteig vor, dürfen dort nur Fahrzeuge mit höchstens 3 500 kg Gesamtgewicht stehen.", "StVO § 23 Abs. 2"),
    ("F125", "rule", "Auf Radfahrstreifen und Radwegen ist schon das Halten verboten, nicht erst das Parken.", "StVO § 24"),
    ("F211", "number", "Wo nur das Parken verboten ist, darf ein Fahrzeug bis zu zehn Minuten oder für die Dauer einer Ladetätigkeit stehen bleiben.", "StVO § 2 Abs. 1 Z 27 und 28"),
    ("F212", "condition", "Im Ortsgebiet ist das Halten auf der Hauptfahrbahn verboten, wenn eine Nebenfahrbahn vorhanden und dort Platz frei ist.", "StVO § 24 Abs. 1"),
])
_add("PFL", "Dokumente und Handy", [
    ("F127", "number", "Nach dem Verlust des Führerscheins berechtigt die Bestätigung der Verlustanzeige höchstens acht Wochen zum Lenken.", "FSG § 14"),
    ("F130", "condition", "Während des Fahrens ist ein Mobiltelefon ohne Freisprecheinrichtung nur als Navigationssystem erlaubt, und nur wenn es im Wageninneren befestigt ist.", "KFG § 102 Abs. 3"),
])

# --- Alkohol, Vertrauensgrundsatz und Partnerkunde -----------------------------------------
_add("TAU", "Alkohol", [
    ("F140", "number", "Ein Lenker darf nur fahren, wenn sein Blutalkoholgehalt unter 0,5 Promille und sein Atemalkoholgehalt unter 0,25 mg/l liegt.", "FSG § 14 Abs. 8"),
    ("F141", "number", "Ab 0,8 Promille Blutalkohol oder 0,4 mg/l Atemalkohol gilt ein Lenker als durch Alkohol beeinträchtigt.", "StVO § 5"),
    ("F220", "condition", "Wer durch Alkohol beeinträchtigt ist, darf ein Fahrzeug weder lenken noch in Betrieb nehmen, schon das Starten des Motors ist also verboten.", "StVO § 5 Abs. 1"),
])
_add("TAU", "Vertrauensgrundsatz, Kinder und Menschen mit Behinderung", [
    ("F143", "rule", "Jeder Straßenbenützer darf grundsätzlich darauf vertrauen, dass andere die Verkehrsvorschriften einhalten.", "StVO § 3"),
    ("F145", "condition", "Der Vertrauensgrundsatz gilt nicht gegenüber Personen mit weißem Stock oder gelber Armbinde.", "StVO § 3"),
    ("F149", "role", "Eine Aufsichtsperson darf auf der Fahrbahn stehen bleiben, solange die Kinder sie überqueren.", "StVO § 29a"),
    ("F231", "condition", "Wer einen Inhaber des Parkausweises für Menschen mit Behinderungen befördert, darf in einer Kurzparkzone ohne zeitliche Beschränkung parken.", "StVO § 29b Abs. 3 lit. b"),
    ("F232", "condition", "Im Halte- und Parkverbot darf ein Fahrzeug mit einem Inhaber des Parkausweises für Menschen mit Behinderungen nur zum Aus- oder Einsteigen samt Ein- und Ausladen des Rollstuhls halten, nicht parken.", "StVO § 29b Abs. 2"),
    ("F233", "condition", "Wo nur ein Parkverbot gilt, etwa bei einer gelben unterbrochenen Randlinie, darf ein Lenker parken, während er einen Inhaber des Parkausweises für Menschen mit Behinderungen befördert.", "StVO § 29b Abs. 3 lit. a"),
])
_add("TAU", "Radfahrer und Fußgänger", [
    ("F150", "condition", "In einer Begegnungszone dürfen Fußgänger die ganze Fahrbahn benützen.", "StVO § 76c"),
    ("F151", "condition", "In einer Wohnstraße dürfen Kinder auf der Fahrbahn spielen.", "StVO § 76b"),
    ("F152", "condition", "In Fahrradstraßen, Wohnstraßen und Begegnungszonen dürfen Radfahrer nebeneinander fahren.", "StVO § 68"),
    ("F153", "number", "Kinder unter 12 Jahren müssen auf jedem Fahrrad einen Helm tragen, auf einem Elektrofahrrad gilt die Helmpflicht für Personen unter 14 Jahren.", "StVO § 68 Abs. 6"),
    ("F154", "number", "Neben einem Kind unter 12 Jahren darf eine Begleitperson ab 16 Jahren nebeneinander radeln.", "StVO § 68"),
    ("F155", "rule", "Mit einem einspurigen Fahrrad ohne Anhänger muss eine vorhandene Radfahranlage benützt werden, wenn sie in der beabsichtigten Fahrtrichtung befahren werden darf.", "StVO § 68 Abs. 1"),
    ("F217", "rule", "Wer in eine Fußgängerzone einfahren darf, etwa in den festgesetzten Ladezeiten, fährt nur an den dafür bestimmten Stellen ein und nur mit Schrittgeschwindigkeit.", "StVO § 76a Abs. 6"),
    ("F230", "role", "Wer nach rechts einbiegt, muss geradeaus weiterfahrenden Fahrzeugen aus derselben Richtung, etwa einem Radfahrer rechts neben ihm, den Vorrang geben.", "StVO § 19 Abs. 5"),
])

# --- Klasse B: Probeführerschein, Insassen, Ladung und Anhänger ----------------------------
_add("KLB", "Umfang der Klasse B und Anhänger", [
    ("F160", "number", "Mit Klasse B dürfen grundsätzlich Kraftwagen mit höchstens 3 500 kg höchstzulässigem Gesamtgewicht gelenkt werden.", "FSG § 2"),
    ("F161", "number", "Ein Fahrzeug der Klasse B darf außer dem Lenkerplatz höchstens acht Sitzplätze haben.", "FSG § 2"),
    ("F162", "condition", "Ein Anhänger, der kein leichter Anhänger ist, darf mit Klasse B gezogen werden, wenn die Kombination insgesamt höchstens 3 500 kg wiegt.", "FSG § 2"),
    ("F163", "condition", "Für Kombinationen über 3 500 kg bis 4 250 kg braucht ein B-Besitzer sieben zusätzliche Ausbildungseinheiten (Code 96).", "FSG § 2"),
])
_add("KLB", "Probeführerschein und Mehrphasenausbildung", [
    ("F164", "number", "Die Probezeit für den ersten Führerschein dauert drei Jahre.", "FSG § 4"),
    ("F165", "number", "In der Probezeit gilt eine Grenze von 0,1 Promille Blutalkohol oder 0,05 mg/l Atemalkohol.", "FSG § 4"),
    ("F166", "rule", "In der Probezeit darf während der Fahrt, auch in Pausen, kein Alkohol getrunken werden.", "FSG § 4"),
    ("F167", "number", "In der Probezeit ist eine Überschreitung um mehr als 20 km/h im Ortsgebiet oder um mehr als 40 km/h im Freiland ein schwerer Verstoß.", "FSG § 4"),
    ("F168", "condition", "Missachten von „Halt“ oder Vorrang und Geisterfahren auf der Autobahn sind in der Probezeit schwere Verstöße.", "FSG § 4"),
    ("F169", "condition", "Jeder schwere Verstoß in der Probezeit führt zu einer Nachschulung und verlängert die Probezeit um ein Jahr.", "FSG § 4"),
    ("F170", "number", "Eine angeordnete Nachschulung muss innerhalb von vier Monaten absolviert werden.", "FSG § 4"),
    ("F171", "sequence", "Die erste Perfektionsfahrt findet zwei bis vier Monate nach dem Erwerb der Klasse B statt.", "FSG § 4b"),
    ("F172", "sequence", "Fahrsicherheitstraining und verkehrspsychologisches Gruppengespräch finden am selben Tag statt, drei bis neun Monate nach dem Führerscheinerwerb.", "FSG § 4b"),
    ("F173", "sequence", "Die zweite Perfektionsfahrt findet sechs bis zwölf Monate nach dem Führerscheinerwerb statt, frühestens drei Monate nach der ersten.", "FSG § 4b"),
])
_add("KLB", "Insassen und Kindersicherung", [
    ("F174", "number", "Kinder unter 14 Jahren, die kleiner als 135 cm sind, brauchen im Pkw ein passendes Kinderrückhaltesystem.", "KFG § 106"),
    ("F176", "condition", "Ein rückwärts gerichteter Kindersitz darf nicht auf einem Sitz mit aktivem Frontairbag verwendet werden.", "KFG § 106"),
    ("F177", "number", "Kinder unter drei Jahren dürfen in Fahrzeugen ohne Rückhaltesysteme nicht befördert werden, ältere Kinder dort nur auf den hinteren Sitzen.", "KFG § 106"),
])
_add("KLB", "Ladung", [
    ("F178", "rule", "Die Ladung darf nicht breiter sein als das Fahrzeug.", "KFG § 101"),
    ("F179", "number", "Die Ladung darf höchstens um ein Viertel der Fahrzeuglänge über das Fahrzeug hinausragen.", "KFG § 101"),
    ("F180", "number", "Ragt die Ladung mehr als 1 m nach vorne oder hinten hinaus, muss ihr äußerstes Ende gut erkennbar gemacht werden.", "KFG § 101"),
])

# --- Fahrzeugtechnik und Ausrüstung --------------------------------------------------------
_add("TEC", "Reifen und Winterausrüstung", [
    ("F190", "number", "Sommerreifen am Pkw brauchen mindestens 1,6 mm Profiltiefe.", "KDV § 4; oe.gv.at Mindestprofiltiefe"),
    ("F191", "number", "Winterreifen am Pkw brauchen mindestens 4 mm Profiltiefe bei Radialreifen und 5 mm bei Diagonalreifen.", "KDV § 4; oe.gv.at Mindestprofiltiefe"),
    ("F192", "condition", "Winterreifen mit weniger als 4 mm Profiltiefe dürfen im Sommer noch als Sommerreifen gefahren werden.", "KDV § 4; oe.gv.at Mindestprofiltiefe"),
    ("F193", "condition", "Ganzjahresreifen mit M+S-Kennzeichnung gelten als Winterreifen, wenn sie die Winter-Mindestprofiltiefe haben.", "KDV § 4; oe.gv.at Mindestprofiltiefe"),
    ("F194", "number", "Von 1. November bis 15. April muss ein Pkw bei winterlichen Fahrbahnverhältnissen auf allen Rädern Winterreifen haben.", "KFG § 102 Abs. 8a"),
    ("F195", "condition", "Statt Winterreifen genügen Schneeketten auf mindestens zwei Antriebsrädern nur, wenn die Fahrbahn durchgehend mit Schnee oder Eis bedeckt ist.", "KFG § 102 Abs. 8a"),
    ("F219", "condition", "Die Winterausrüstungspflicht von 1. November bis 15. April gilt auch für Klein-Lkw bis 3,5 t (Klasse N1), nicht nur für Pkw.", "KFG § 102 Abs. 8a"),
])
_add("TEC", "Beleuchtung", [
    ("F196", "condition", "Im Ortsgebiet ist Fernlicht nur für Warnzeichen erlaubt oder wo mehr als 50 km/h gelten und die Straßenbeleuchtung nicht ausreicht.", "KFG § 99"),
    ("F198", "rule", "Bei Dämmerung und Dunkelheit darf nicht nur mit Begrenzungslicht gefahren werden.", "KFG § 99"),
    ("F199", "condition", "Ein Pkw ohne Anhänger darf im Ortsgebiet beim Halten oder Parken nur mit Parklicht beleuchtet sein.", "KFG § 99"),
    ("F218", "condition", "Außerhalb des Ortsgebiets ist Fernlicht verboten, wo die Straßenbeleuchtung ausreicht, und wenn das Fahrzeug stillsteht.", "KFG § 99"),
])
_add("TEC", "Ausrüstung und Umwelt", [
    ("F202", "condition", "Die Warnweste muss beim Aufstellen des Warndreiecks getragen werden und auf Autobahnen und Autostraßen immer, sobald man außerhalb des Fahrzeugs ist.", "KFG § 102 Abs. 10"),
    ("F203", "rule", "Den Motor im Stand warmlaufen zu lassen ist als vermeidbarer Lärm und Abgas verboten.", "KFG § 102 Abs. 4"),
])

FACTS, TOPICS = [], {}
for _seg, _rows in _ROWS.items():
    for _topic, _fid, _typ, _text, _tag in _rows:
        FACTS.append((_fid, _seg, _typ, _text, _tag))
        TOPICS[_fid] = _topic
