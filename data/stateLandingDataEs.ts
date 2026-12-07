import { StateLandingInfo } from "./stateLandingData";

export const stateLandingDataEs: Record<string, StateLandingInfo> = {
  AL: {
    retakeWaitTime: "Siguiente día hábil",
    retakeInfo: "Consulta con el ALEA de Alabama el tiempo de espera y la tarifa para repetir el examen. Tigertest aún no los ha confirmado con una fuente oficial.",
    handbookUrl: "https://www.alea.gov/dps/driver-license/driver-manual",
    handbookName: "Alabama Driver Manual",
    notableRules: [
      "Alabama usa un sistema de Licencia de Conducir Gradual (GDL) para conductores menores de 18 años, con restricciones de conducción nocturna y de pasajeros.",
      "Los conductores nuevos menores de 18 años no pueden llevar más de 1 pasajero no familiar menor de 21 años durante los primeros 6 meses.",
      "Todos los titulares de permiso menores de 18 años deben completar un mínimo de 30 horas de práctica de conducción supervisada, incluyendo 4 horas de noche."
    ],
    neighboringSlugs: ["mississippi", "tennessee", "georgia", "florida"],
    onlineTestInfo: "Consulta con el ALEA de Alabama. Las reglas sobre exámenes en línea cambian con frecuencia, y Tigertest aún no ha confirmado la regla actual de Alabama con una fuente oficial."
  },
  AK: {
    retakeWaitTime: "1 día",
    retakeInfo: "Puedes volver a tomar el examen escrito de Alaska al día siguiente.",
    handbookUrl: "https://dmv.alaska.gov/media/t5ef5vi2/dlman.pdf",
    handbookName: "Alaska Driver Manual",
    notableRules: [
      "Los titulares de permiso menores de 18 años deben mantener el permiso por al menos 6 meses antes de tomar el examen práctico de manejo.",
      "Los conductores nuevos menores de 18 años tienen restricción de horario y no pueden conducir entre la 1:00 AM y las 5:00 AM."
    ],
    neighboringSlugs: ["washington", "hawaii"],
    onlineTestInfo: "Sí. Alaska ofrece el examen escrito en línea en ak.knowtodrive.com. También puedes tomarlo en una oficina del DMV."
  },
  AZ: {
    retakeWaitTime: "Siguiente día hábil",
    retakeInfo: "Consulta con el MVD de Arizona el tiempo de espera y la tarifa para repetir el examen. Tigertest aún no los ha confirmado con una fuente oficial.",
    handbookUrl: "https://azdot.gov/mvd/driver-services/driver-license-information/arizona-driver-license-manual",
    handbookName: "Arizona Driver License Manual",
    notableRules: [
      "Las licencias de conducir de Arizona no vencen hasta los 65 años.",
      "La Licencia de Conducir Gradual de Arizona restringe a los pasajeros menores de 18 años y la conducción nocturna durante los primeros 6 meses.",
      "Arizona prohíbe el uso de teléfonos celulares de mano mientras se conduce para todos los conductores."
    ],
    neighboringSlugs: ["california", "nevada", "utah", "new-mexico", "colorado"],
    onlineTestInfo: "Sí. Arizona ofrece Permit Test @ Home a través de AZMVDNow.gov. También puedes tomar el examen en una oficina del MVD o con un tercero autorizado."
  },
  AR: {
    retakeWaitTime: "1 día",
    retakeInfo: "Consulta con el DFA de Arkansas el tiempo de espera y la tarifa para repetir el examen. Tigertest aún no los ha confirmado con una fuente oficial.",
    handbookUrl: "https://www.dfa.arkansas.gov/driver-services/driver-license/study-materials/",
    handbookName: "Arkansas Driver License Study Guide",
    notableRules: [
      "Arkansas permite permisos de aprendizaje a los 14 años con el consentimiento de un padre o tutor.",
      "Los titulares de permiso menores de 18 años deben completar un curso de educación vial y registrar horas de conducción supervisada.",
      "Los titulares de licencia intermedia menores de 18 años no pueden conducir entre las 11:00 PM y las 4:00 AM excepto por trabajo o emergencias."
    ],
    neighboringSlugs: ["missouri", "tennessee", "mississippi", "louisiana", "texas", "oklahoma"],
    onlineTestInfo: "Consulta con el DFA de Arkansas. Las reglas sobre exámenes en línea cambian con frecuencia, y Tigertest aún no ha confirmado la regla actual de Arkansas con una fuente oficial."
  },
  CA: {
    retakeWaitTime: "7 días",
    retakeInfo: "Los menores deben esperar 7 días para repetir un examen de conocimientos reprobado, sin contar el día en que reprobaron. Tienes tres intentos antes de tener que volver a solicitarlo.",
    handbookUrl: "https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/",
    handbookName: "California Driver Handbook",
    notableRules: [
      "California requiere 50 horas de práctica de conducción supervisada (10 horas de noche) antes de tomar el examen práctico de manejo.",
      "Los titulares de licencia provisional menores de 18 años no pueden llevar pasajeros menores de 20 años durante los primeros 12 meses, a menos que estén acompañados por un conductor con licencia de 25 años o más.",
      "El examen escrito de California para menores de 18 años tiene 46 preguntas, y necesitas responder 38 correctamente (83%) para aprobar."
    ],
    neighboringSlugs: ["oregon", "nevada", "arizona"],
    onlineTestInfo: "Consulta con el DMV de California. Las reglas sobre exámenes en línea cambian con frecuencia, y Tigertest aún no ha confirmado la regla actual de California con una fuente oficial."
  },
  CO: {
    retakeWaitTime: "1 día",
    retakeInfo: "Debes esperar hasta el siguiente día hábil para repetir el examen escrito de Colorado.",
    handbookUrl: "https://dmv.colorado.gov/driver-guide",
    handbookName: "Colorado Driver Handbook",
    notableRules: [
      "Colorado requiere que los titulares de permiso menores de 16 años mantengan su permiso por 12 meses antes de tomar el examen práctico de manejo.",
      "Los conductores menores tienen toque de queda nocturno: no pueden conducir entre la medianoche y las 5:00 AM durante el primer año.",
      "Colorado requiere que todos los titulares de permiso menores de 18 años completen 50 horas de conducción supervisada (10 horas de noche)."
    ],
    neighboringSlugs: ["wyoming", "nebraska", "kansas", "new-mexico", "utah"],
    onlineTestInfo: "Consulta con el DMV de Colorado. Las reglas sobre exámenes en línea cambian con frecuencia, y Tigertest aún no ha confirmado la regla actual de Colorado con una fuente oficial."
  },
  CT: {
    retakeWaitTime: "1 día",
    retakeInfo: "Si repruebas el examen de conocimientos de Connecticut, debes esperar siete días antes de repetirlo.",
    handbookUrl: "https://portal.ct.gov/dmv/licenses/license-manuals",
    handbookName: "Connecticut Driver's Manual",
    notableRules: [
      "Connecticut requiere que los titulares de permiso de 16 y 17 años completen al menos 40 horas de práctica al volante.",
      "Durante los primeros 6 meses, los conductores de 16 y 17 años solo pueden llevar a un padre o tutor, a un instructor de manejo o a una persona de 20 años o más que haya tenido licencia durante cuatro años o más.",
      "Los titulares de permiso de 16 y 17 años esperan 120 días (con formación en una escuela de manejo o secundaria) o 180 días (los demás) antes del examen práctico."
    ],
    neighboringSlugs: ["new-york", "massachusetts", "rhode-island"],
    onlineTestInfo: "Consulta con el DMV de Connecticut. Las reglas sobre exámenes en línea cambian con frecuencia, y Tigertest aún no ha confirmado la regla actual de Connecticut con una fuente oficial."
  },
  DE: {
    retakeWaitTime: "7 días",
    retakeInfo: "Consulta con el DMV de Delaware el tiempo de espera y la tarifa para repetir el examen. Tigertest aún no los ha confirmado con una fuente oficial.",
    handbookUrl: "https://www.dmv.de.gov/driver-services/licenses/delaware-driver-manual",
    handbookName: "Delaware Driver Manual",
    notableRules: [
      "Delaware requiere que los titulares de permiso de aprendizaje tengan al menos 16 años.",
      "Los titulares de permiso deben completar un mínimo de 50 horas de práctica de conducción supervisada (10 de noche) antes del examen.",
      "Los conductores nuevos menores de 18 años no pueden llevar más de 1 pasajero menor de 18 años que no sea familiar durante los primeros 6 meses."
    ],
    neighboringSlugs: ["maryland", "pennsylvania", "new-jersey"],
    onlineTestInfo: "Consulta con el DMV de Delaware. Las reglas sobre exámenes en línea cambian con frecuencia, y Tigertest aún no ha confirmado la regla actual de Delaware con una fuente oficial."
  },
  DC: {
    retakeWaitTime: "3 días",
    retakeInfo: "Puedes repetir el examen después de tres días calendario completos. Tras seis reprobaciones en 12 meses, debes esperar 12 meses para el siguiente examen.",
    handbookUrl: "https://dmv.dc.gov/page/driver-knowledge-test",
    handbookName: "DC Driver Knowledge Test Guide",
    notableRules: [
      "DC requiere que los titulares de permiso de aprendizaje tengan al menos 16 años.",
      "Los titulares de permiso deben completar un curso de educación vial aprobado antes de programar el examen práctico de manejo.",
      "Los titulares de licencia provisional menores de 21 años no pueden conducir entre la medianoche y las 6:00 AM."
    ],
    neighboringSlugs: ["maryland", "virginia"],
    onlineTestInfo: "Sí. El DC DMV ofrece el examen de conocimientos de forma virtual y en un centro local de supervisión de exámenes, además de en sus centros de servicio."
  },
  FL: {
    retakeWaitTime: "1 día",
    retakeInfo: "Consulta con el FLHSMV de Florida el tiempo de espera y la tarifa para repetir el examen. Tigertest aún no los ha confirmado con una fuente oficial.",
    handbookUrl: "https://www.flhsmv.gov/driver-licenses-id-cards/handbooks-manuals/",
    handbookName: "Florida Driver's Handbook",
    notableRules: [
      "Florida requiere completar un curso de Educación sobre Leyes de Tránsito y Abuso de Sustancias (TLSAE) antes de obtener un permiso de aprendizaje.",
      "Un conductor con licencia de 16 años solo puede conducir entre las 6 a.m. y las 11 p.m., y uno de 17 años solo entre las 5 a.m. y la 1 a.m., salvo que vaya o vuelva del trabajo o lo acompañe un conductor con licencia de 21 años o más."
    ],
    neighboringSlugs: ["georgia", "alabama"],
    onlineTestInfo: "Sí, si eres menor de 18 años. Los administradores externos aprobados ofrecen el examen de conocimientos Clase E en línea, con un formulario de supervisión de los padres. Los demás lo toman en un centro de servicio."
  },
  GA: {
    retakeWaitTime: "1 día",
    retakeInfo: "Debes esperar al menos un día para repetir el examen, y al menos 7 días después de una segunda reprobación o posterior. Pagas la tarifa cada vez.",
    handbookUrl: "https://dds.georgia.gov/drivers-manual",
    handbookName: "Georgia DDS Driver's Manual",
    notableRules: [
      "La Ley de Joshua de Georgia requiere que los conductores menores de 18 años completen 40 horas de conducción supervisada (6 horas de noche).",
      "Los conductores menores de 18 años no pueden llevar más de 3 pasajeros menores de 21 años que no sean familiares durante los primeros 6 meses."
    ],
    neighboringSlugs: ["florida", "alabama", "tennessee", "north-carolina", "south-carolina"],
    onlineTestInfo: "Consulta con el DDS de Georgia. Las reglas sobre exámenes en línea cambian con frecuencia, y Tigertest aún no ha confirmado la regla actual de Georgia con una fuente oficial."
  },
  HI: {
    retakeWaitTime: "7 días",
    retakeInfo: "Si repruebas el examen escrito de Hawaii, debes esperar siete días antes de repetirlo.",
    handbookUrl: "https://hidot.hawaii.gov/highways/home/driver-licensing/hawaii-drivers-manual/",
    handbookName: "Hawaii Driver's Manual",
    notableRules: [
      "Hawaii requiere que los titulares de permiso mantengan su permiso por al menos 180 días antes de tomar el examen práctico de manejo.",
      "Los conductores nuevos menores de 18 años no pueden conducir entre las 11:00 PM y las 5:00 AM a menos que viajen hacia o desde el trabajo.",
      "Hawaii permite permisos de aprendizaje a partir de los 15 años y 6 meses."
    ],
    neighboringSlugs: ["california"],
    onlineTestInfo: "Sí. Los residentes de Hawaii pueden tomar el examen escrito de Clase 3 en línea en knowtodrive.com/hawaii, con una computadora de escritorio o portátil con cámara web. Los solicitantes menores de 18 años necesitan la presencia de un adulto mayor de 21."
  },
  ID: {
    retakeWaitTime: "3 días",
    retakeInfo: "Consulta con el ITD de Idaho el tiempo de espera y la tarifa para repetir el examen. Tigertest aún no los ha confirmado con una fuente oficial.",
    handbookUrl: "https://itd.idaho.gov/drive/manuals/",
    handbookName: "Idaho Driver's Manual",
    notableRules: [
      "Idaho permite permisos de aprendizaje a los 14 años y 6 meses con un curso de educación vial completado.",
      "Los titulares de permiso de instrucción supervisada deben completar la capacitación de conducción, incluyendo 50 horas de práctica de manejo (10 de noche)."
    ],
    neighboringSlugs: ["montana", "wyoming", "utah", "nevada", "oregon", "washington"],
    onlineTestInfo: "El examen de conocimientos de Idaho se toma en una oficina de licencias de conducir del condado."
  },
  IL: {
    retakeWaitTime: "1 día",
    retakeInfo: "Consulta con el SOS de Illinois el tiempo de espera y la tarifa para repetir el examen. Tigertest aún no los ha confirmado con una fuente oficial.",
    handbookUrl: "https://www.ilsos.gov/publications/pdf_publications/dsd_a112.pdf",
    handbookName: "Illinois Rules of the Road",
    notableRules: [
      "Illinois requiere que los titulares de permiso menores de 18 años mantengan su permiso por al menos 9 meses antes del examen.",
      "Los conductores menores de 18 años no pueden conducir entre las 10:00 PM (11:00 PM los fines de semana) y las 6:00 AM.",
      "Todos los conductores de Illinois deben pasar un examen de visión en cada renovación de licencia."
    ],
    neighboringSlugs: ["indiana", "wisconsin", "iowa", "missouri", "kentucky"],
    onlineTestInfo: "Consulta con el SOS de Illinois. Las reglas sobre exámenes en línea cambian con frecuencia, y Tigertest aún no ha confirmado la regla actual de Illinois con una fuente oficial."
  },
  IN: {
    retakeWaitTime: "1 día",
    retakeInfo: "Si repruebas un examen de conocimientos de Indiana, debes esperar hasta el siguiente día hábil para tomar otro.",
    handbookUrl: "https://www.in.gov/bmv/licenses-permits-ids/files/drivers-manual.pdf",
    handbookName: "Indiana Driver's Manual",
    notableRules: [
      "Indiana requiere que los titulares de permiso registren 50 horas de conducción supervisada (10 horas de noche) antes del examen práctico de manejo.",
      "Los conductores menores de 18 años con licencia provisional no pueden conducir entre las 10:00 PM y las 5:00 AM excepto por trabajo o escuela.",
      "Indiana permite permisos de aprendizaje a los 15 años con inscripción en un curso certificado de educación vial."
    ],
    neighboringSlugs: ["illinois", "michigan", "ohio", "kentucky"],
    onlineTestInfo: "No. El examen de conocimientos de Indiana se hace por computadora en una sucursal del BMV. Llega al menos 30 minutos antes del cierre."
  },
  IA: {
    retakeWaitTime: "1 día",
    retakeInfo: "Consulta con el DOT de Iowa el tiempo de espera y la tarifa para repetir el examen. Tigertest aún no los ha confirmado con una fuente oficial.",
    handbookUrl: "https://iowadot.gov/mvd/driverslicense/manual",
    handbookName: "Iowa Driver's Manual",
    notableRules: [
      "El examen de conocimientos de Iowa tiene 35 preguntas, y debes responder 28 correctamente (80%) para aprobar.",
      "Los titulares de licencia intermedia menores de 18 años tienen restricción de conducir entre las 12:30 AM y las 5:00 AM."
    ],
    neighboringSlugs: ["minnesota", "wisconsin", "illinois", "missouri", "nebraska", "south-dakota"],
    onlineTestInfo: "El DOT de Iowa ofrece un examen de permiso en línea llamado Skip the Trip. Consulta su página para saber quién puede usarlo."
  },
  KS: {
    retakeWaitTime: "1 día",
    retakeInfo: "Consulta con el DMV de Kansas el tiempo de espera y la tarifa para repetir el examen. Tigertest aún no los ha confirmado con una fuente oficial.",
    handbookUrl: "https://www.ksrevenue.gov/dovmanuals.html",
    handbookName: "Kansas Driving Handbook",
    notableRules: [
      "Los titulares de licencia restringida menores de 16 años no pueden conducir entre las 9:00 PM y las 5:00 AM.",
      "Kansas requiere que los titulares de permiso menores de 16 años mantengan su permiso por 12 meses antes de poder actualizarlo."
    ],
    neighboringSlugs: ["nebraska", "missouri", "oklahoma", "colorado"],
    onlineTestInfo: "Sí. Kansas ofrece un examen escrito por internet en ks.knowtodrive.com. El examen en la oficina sigue disponible."
  },
  KY: {
    retakeWaitTime: "7 días",
    retakeInfo: "Consulta con el DMV de Kentucky el tiempo de espera y la tarifa para repetir el examen. Tigertest aún no los ha confirmado con una fuente oficial.",
    handbookUrl: "https://drive.ky.gov/driver-licensing/Pages/Driver-Manual.aspx",
    handbookName: "Kentucky Driver Manual",
    notableRules: [
      "Kentucky requiere que los titulares de permiso mantengan su permiso por al menos 180 días antes de tomar el examen práctico de manejo.",
      "Los conductores menores de 18 años tienen toque de queda nocturno y no pueden conducir entre la medianoche y las 6:00 AM.",
      "Kentucky requiere 60 horas de práctica de conducción supervisada (10 horas de noche) antes del examen práctico de manejo."
    ],
    neighboringSlugs: ["indiana", "ohio", "west-virginia", "virginia", "tennessee"],
    onlineTestInfo: "La Policía Estatal de Kentucky administra el examen escrito con cita en sus oficinas regionales de exámenes de conducir."
  },
  LA: {
    retakeWaitTime: "1 día",
    retakeInfo: "Consulta con el OMV de Louisiana el tiempo de espera y la tarifa para repetir el examen. Tigertest aún no los ha confirmado con una fuente oficial.",
    handbookUrl: "https://www.expresslane.org/Pages/Driver-Guide.aspx",
    handbookName: "Louisiana Driver's Guide",
    notableRules: [
      "Louisiana requiere que todos los conductores primerizos menores de 18 años completen un curso de educación vial aprobado por el estado.",
      "Los titulares de permiso deben mantener el permiso por al menos 180 días antes de tomar el examen práctico de manejo.",
      "Los titulares de licencia intermedia menores de 17 años no pueden conducir entre las 11:00 PM y las 5:00 AM."
    ],
    neighboringSlugs: ["texas", "arkansas", "mississippi"],
    onlineTestInfo: "Tu proveedor de educación vial administra el examen de conocimientos. La OMV examina a los estudiantes cuya escuela no lo ofrece."
  },
  ME: {
    retakeWaitTime: "1 día",
    retakeInfo: "Consulta con el BMV de Maine el tiempo de espera y la tarifa para repetir el examen. Tigertest aún no los ha confirmado con una fuente oficial.",
    handbookUrl: "https://www.maine.gov/sos/bmv/licenses/motorist-handbook.html",
    handbookName: "Maine Motorist Handbook and Study Guide",
    notableRules: [
      "Maine requiere que los titulares de permiso menores de 18 años mantengan su permiso por al menos 6 meses antes de tomar el examen práctico de manejo.",
      "Los conductores nuevos menores de 21 años no pueden llevar pasajeros menores de 20 años (excepto familiares) durante los primeros 270 días.",
      "Maine requiere 70 horas de conducción supervisada (10 horas de noche)."
    ],
    neighboringSlugs: ["new-hampshire", "massachusetts", "vermont"],
    onlineTestInfo: "Consulta con el BMV de Maine. Las reglas sobre exámenes en línea cambian con frecuencia, y Tigertest aún no ha confirmado la regla actual de Maine con una fuente oficial."
  },
  MD: {
    retakeWaitTime: "7 días",
    retakeInfo: "Si repruebas el examen de conocimientos de Maryland, puedes repetirlo al día siguiente.",
    handbookUrl: "https://mva.maryland.gov/pages/driver-manuals.aspx",
    handbookName: "Maryland Driver's Manual",
    notableRules: [
      "Maryland requiere 60 horas de conducción supervisada (10 de noche) antes de tomar el examen práctico de manejo."
    ],
    neighboringSlugs: ["delaware", "pennsylvania", "virginia", "west-virginia", "district-of-columbia"],
    onlineTestInfo: "No. El examen de conocimientos de Maryland se toma en una oficina de la MVA."
  },
  MA: {
    retakeWaitTime: "1 día",
    retakeInfo: "Consulta con el RMV de Massachusetts el tiempo de espera y la tarifa para repetir el examen. Tigertest aún no los ha confirmado con una fuente oficial.",
    handbookUrl: "https://www.mass.gov/lists/drivers-manuals",
    handbookName: "Massachusetts Driver's Manual",
    notableRules: [
      "Los conductores menores de 18 años tienen una Licencia de Operador Junior (JOL) con restricciones de pasajeros y conducción nocturna.",
      "Los titulares de JOL no pueden conducir entre las 12:30 AM y las 5:00 AM y no pueden llevar pasajeros menores de 18 años (excepto hermanos) durante los primeros 6 meses."
    ],
    neighboringSlugs: ["connecticut", "rhode-island", "new-hampshire", "new-york", "vermont"],
    onlineTestInfo: "Sí. Puedes tomar el examen del permiso de aprendizaje en línea o en un centro de servicio del RMV. El examen en línea requiere una computadora con cámara, no un teléfono ni una tableta."
  },
  MI: {
    retakeWaitTime: "1 día",
    retakeInfo: "Consulta con el SOS de Michigan el tiempo de espera y la tarifa para repetir el examen. Tigertest aún no los ha confirmado con una fuente oficial.",
    handbookUrl: "https://www.michigan.gov/sos/resources/read-the-drivers-manual",
    handbookName: "What Every Driver Must Know (Michigan)",
    notableRules: [
      "Michigan usa un sistema de licencias graduales de dos niveles (Nivel 1 y Nivel 2) para conductores menores de 18 años.",
      "Los titulares de Nivel 1 (permiso) deben registrar 50 horas de conducción supervisada (10 de noche) y mantener el permiso por al menos 180 días."
    ],
    neighboringSlugs: ["ohio", "indiana", "wisconsin"],
    onlineTestInfo: "Sí, si tienes 18 años o más: toma el examen escrito en Michigan.gov/SOSOnlineTesting con una cámara web. La opción en línea no incluye a los solicitantes menores de 18 años."
  },
  MN: {
    retakeWaitTime: "1 día",
    retakeInfo: "Consulta con el DVS de Minnesota el tiempo de espera y la tarifa para repetir el examen. Tigertest aún no los ha confirmado con una fuente oficial.",
    handbookUrl: "https://dps.mn.gov/divisions/dvs/forms-documents/Pages/drivers-manual.aspx",
    handbookName: "Minnesota Driver's Manual",
    notableRules: [
      "Minnesota prohíbe todo uso de teléfono celular (de mano y manos libres) para conductores menores de 18 años.",
      "Los titulares de licencia provisional menores de 18 años no pueden conducir entre la medianoche y las 5:00 AM durante los primeros 6 meses.",
      "Minnesota requiere que los titulares de permiso mantengan el permiso por al menos 6 meses y completen 40 horas de conducción supervisada."
    ],
    neighboringSlugs: ["wisconsin", "iowa", "south-dakota", "north-dakota"],
    onlineTestInfo: "Sí. Minnesota permite que supervisores externos aprobados administren el examen de conocimientos Clase D en línea. También puedes tomarlo en una estación de exámenes del DVS."
  },
  MS: {
    retakeWaitTime: "1 día",
    retakeInfo: "Consulta con el DPS de Mississippi el tiempo de espera y la tarifa para repetir el examen. Tigertest aún no los ha confirmado con una fuente oficial.",
    handbookUrl: "https://www.dps.ms.gov/driver-services/new-licenses",
    handbookName: "Mississippi Driver's Manual",
    notableRules: [
      "Mississippi permite permisos de aprendizaje a los 15 años con consentimiento de los padres.",
      "Los titulares de licencia intermedia menores de 16 años no pueden conducir entre las 10:00 PM y las 6:00 AM.",
      "Mississippi requiere que los titulares de permiso mantengan el permiso por al menos 12 meses antes de tomar el examen para la licencia completa."
    ],
    neighboringSlugs: ["alabama", "tennessee", "arkansas", "louisiana"],
    onlineTestInfo: "Consulta con el DPS de Mississippi. Las reglas sobre exámenes en línea cambian con frecuencia, y Tigertest aún no ha confirmado la regla actual de Mississippi con una fuente oficial."
  },
  MO: {
    retakeWaitTime: "1 día",
    retakeInfo: "Puedes tomar un examen escrito de Missouri hasta dos veces al día hasta que lo apruebes.",
    handbookUrl: "https://dor.mo.gov/driver-license/manuals/",
    handbookName: "Missouri Driver Guide",
    notableRules: [
      "Missouri requiere que los titulares de permiso mantengan su permiso por al menos 182 días antes de tomar el examen práctico de manejo.",
      "Los titulares de licencia intermedia menores de 18 años no pueden conducir entre la 1:00 AM y las 5:00 AM.",
      "Missouri requiere 40 horas de conducción supervisada (10 de noche) antes del examen práctico de manejo."
    ],
    neighboringSlugs: ["iowa", "illinois", "kentucky", "tennessee", "arkansas", "kansas"],
    onlineTestInfo: "La Patrulla de Carreteras del Estado de Missouri administra el examen escrito en sus estaciones de examen en los 114 condados."
  },
  MT: {
    retakeWaitTime: "1 día",
    retakeInfo: "Consulta con el MVD de Montana el tiempo de espera y la tarifa para repetir el examen. Tigertest aún no los ha confirmado con una fuente oficial.",
    handbookUrl: "https://dojmt.gov/driving/driver-licensing/",
    handbookName: "Montana Driver Manual",
    notableRules: [
      "Montana permite permisos de aprendizaje a los 14 años y 6 meses con un curso de educación vial completado.",
      "Montana no tiene una prohibición estatal de teléfonos celulares de mano para conductores adultos, aunque enviar mensajes de texto mientras se conduce está prohibido."
    ],
    neighboringSlugs: ["north-dakota", "south-dakota", "wyoming", "idaho"],
    onlineTestInfo: "Consulta con el MVD de Montana. Las reglas sobre exámenes en línea cambian con frecuencia, y Tigertest aún no ha confirmado la regla actual de Montana con una fuente oficial."
  },
  NE: {
    retakeWaitTime: "1 día",
    retakeInfo: "Consulta con el DMV de Nebraska el tiempo de espera y la tarifa para repetir el examen. Tigertest aún no los ha confirmado con una fuente oficial.",
    handbookUrl: "https://dmv.nebraska.gov/dl/drivers-manuals",
    handbookName: "Nebraska Driver's Manual",
    notableRules: [
      "Nebraska permite permisos de aprendizaje (Provisional Operator's Permit) a los 14 años.",
      "Los titulares de POP deben estar acompañados por un conductor con licencia que tenga al menos 21 años.",
      "Nebraska requiere que los conductores menores de 18 años completen la educación vial y registren horas de conducción supervisada."
    ],
    neighboringSlugs: ["south-dakota", "iowa", "missouri", "kansas", "colorado", "wyoming"],
    onlineTestInfo: "Consulta con el DMV de Nebraska. Las reglas sobre exámenes en línea cambian con frecuencia, y Tigertest aún no ha confirmado la regla actual de Nebraska con una fuente oficial."
  },
  NV: {
    retakeWaitTime: "7 días",
    retakeInfo: "El DMV de Nevada cobra $10 por cada repetición del examen. Su página de exámenes no indica un período de espera.",
    handbookUrl: "https://dmvnv.com/dlstudyguide.htm",
    handbookName: "Nevada Driver's Handbook",
    notableRules: [
      "Los titulares de permiso deben mantener el permiso por al menos 6 meses y registrar 50 horas de conducción supervisada (10 de noche).",
      "Nevada prohíbe todo uso de teléfonos celulares de mano mientras se conduce, incluyendo en semáforos en rojo."
    ],
    neighboringSlugs: ["california", "oregon", "idaho", "utah", "arizona"],
    onlineTestInfo: "Sí. El examen de conocimientos está disponible en línea en KnowToDrive Nevada, con una computadora con cámara. También puedes tomarlo en una oficina del DMV."
  },
  NH: {
    retakeWaitTime: "10 días",
    retakeInfo: "Tras reprobar un examen de New Hampshire, debes esperar diez días calendario antes de repetirlo.",
    handbookUrl: "https://www.dmv.nh.gov/driver-licensing/drivers-manuals",
    handbookName: "New Hampshire Driver's Manual",
    notableRules: [
      "New Hampshire no requiere que los conductores adultos usen cinturón de seguridad, pero los menores de 18 años sí deben usarlo.",
      "Los titulares de permiso deben mantener el permiso por al menos 40 días antes del examen práctico de manejo.",
      "Los conductores nuevos menores de 18 años tienen restricciones de pasajeros durante los primeros 6 meses de licencia."
    ],
    neighboringSlugs: ["maine", "vermont", "massachusetts"],
    onlineTestInfo: "No. New Hampshire administra sus exámenes de conocimientos en un sistema de pantalla táctil en el DMV, solo con cita."
  },
  NJ: {
    retakeWaitTime: "14 días",
    retakeInfo: "Consulta con el MVC de New Jersey el tiempo de espera y la tarifa para repetir el examen. Tigertest aún no los ha confirmado con una fuente oficial.",
    handbookUrl: "https://www.nj.gov/mvc/pdf/license/drivermanual.pdf",
    handbookName: "New Jersey Driver Manual",
    notableRules: [
      "El examen escrito de New Jersey tiene 50 preguntas y requiere un 80% para aprobar.",
      "Los titulares de permiso GDL no pueden conducir entre las 11:01 PM y las 5:00 AM y solo pueden llevar 1 pasajero adicional."
    ],
    neighboringSlugs: ["new-york", "pennsylvania", "delaware"],
    onlineTestInfo: "El examen de conocimientos de New Jersey se toma con cita en un centro de exámenes de conducir de la MVC."
  },
  NM: {
    retakeWaitTime: "1 día",
    retakeInfo: "Consulta con el MVD de New Mexico el tiempo de espera y la tarifa para repetir el examen. Tigertest aún no los ha confirmado con una fuente oficial.",
    handbookUrl: "https://www.mvd.newmexico.gov/drivers/driver-manuals/",
    handbookName: "New Mexico Driver Manual",
    notableRules: [
      "New Mexico permite permisos de aprendizaje a los 15 años con consentimiento de los padres.",
      "Los titulares de permiso deben mantener el permiso por al menos 6 meses y registrar horas de conducción supervisada.",
      "Los titulares de licencia provisional no pueden conducir entre la medianoche y las 5:00 AM y están limitados a 1 pasajero menor de 21 años."
    ],
    neighboringSlugs: ["arizona", "utah", "colorado", "oklahoma", "texas"],
    onlineTestInfo: "Consulta con el MVD de New Mexico. Las reglas sobre exámenes en línea cambian con frecuencia, y Tigertest aún no ha confirmado la regla actual de New Mexico con una fuente oficial."
  },
  NY: {
    retakeWaitTime: "1 día",
    retakeInfo: "Consulta con el DMV de New York el tiempo de espera y la tarifa para repetir el examen. Tigertest aún no los ha confirmado con una fuente oficial.",
    handbookUrl: "https://dmv.ny.gov/driver-license/drivers-manual",
    handbookName: "New York State Driver's Manual",
    notableRules: [
      "El DMV de New York ofrece el examen del permiso Clase D en 20 idiomas.",
      "Los titulares de licencia junior (menores de 18 años) tienen restricciones geográficas y de horario que varían según la región."
    ],
    neighboringSlugs: ["new-jersey", "pennsylvania", "connecticut", "massachusetts", "vermont"],
    onlineTestInfo: "Sí, si eres menor de 18 años: el DMV te da la opción de tomar el examen del permiso en línea. Los solicitantes de 18 años o más lo toman en una oficina del DMV."
  },
  NC: {
    retakeWaitTime: "1 día",
    retakeInfo: "Si repruebas el examen de conocimientos de North Carolina, puedes repetirlo a los siete días calendario.",
    handbookUrl: "https://www.ncdot.gov/dmv/license-id/driver-licenses/new-drivers/Pages/handbook.aspx",
    handbookName: "North Carolina Driver's Handbook",
    notableRules: [
      "North Carolina requiere que los titulares de permiso menores de 18 años mantengan el permiso por al menos 12 meses.",
      "Los titulares de licencia provisional limitada no pueden conducir entre las 9:00 PM y las 5:00 AM durante los primeros 6 meses.",
      "Todos los solicitantes de permiso menores de 18 años deben tener a un padre o tutor que firme la solicitud."
    ],
    neighboringSlugs: ["virginia", "tennessee", "georgia", "south-carolina"],
    onlineTestInfo: "Consulta con el DMV de North Carolina. Las reglas sobre exámenes en línea cambian con frecuencia, y Tigertest aún no ha confirmado la regla actual de North Carolina con una fuente oficial."
  },
  ND: {
    retakeWaitTime: "1 día",
    retakeInfo: "Consulta con el DOT de North Dakota el tiempo de espera y la tarifa para repetir el examen. Tigertest aún no los ha confirmado con una fuente oficial.",
    handbookUrl: "https://www.dot.nd.gov/divisions/driverslicense/manuals.htm",
    handbookName: "North Dakota Non-Commercial Drivers License Manual",
    notableRules: [
      "Los titulares de permiso menores de 16 años deben completar un curso de educación vial aprobado por el estado."
    ],
    neighboringSlugs: ["montana", "south-dakota", "minnesota"],
    onlineTestInfo: "Consulta con el DOT de North Dakota. Las reglas sobre exámenes en línea cambian con frecuencia, y Tigertest aún no ha confirmado la regla actual de North Dakota con una fuente oficial."
  },
  OH: {
    retakeWaitTime: "1 día",
    retakeInfo: "Si repruebas el examen de conocimientos de Ohio, debes esperar al menos 24 horas antes de repetirlo.",
    handbookUrl: "https://www.bmv.ohio.gov/dl-manuals.aspx",
    handbookName: "Ohio's Digest of Motor Vehicle Laws",
    notableRules: [
      "Los titulares de permiso temporal deben mantener el permiso por al menos 6 meses y registrar 50 horas de conducción supervisada (10 de noche).",
      "Los titulares de licencia probatoria no pueden conducir entre la medianoche y las 6 a.m. ni llevar a más de un pasajero que no sea de la familia, salvo que los acompañe un padre o tutor."
    ],
    neighboringSlugs: ["michigan", "indiana", "kentucky", "west-virginia", "pennsylvania"],
    onlineTestInfo: "Sí. Puedes tomar el examen de conocimientos a través de los servicios en línea del BMV de Ohio. Los solicitantes de 15 años y medio a 18 años necesitan la presencia de un adulto supervisor, y algunos solicitantes deben examinarse en persona."
  },
  OK: {
    retakeWaitTime: "1 día",
    retakeInfo: "Tienes dos intentos en línea y después debes examinarte en persona. Cada intento reprobado añade una tarifa de $4.",
    handbookUrl: "https://oklahoma.gov/dps/obtain-a-driver-license-id-card/handbooks.html",
    handbookName: "Oklahoma Driver's Manual",
    notableRules: [
      "Los titulares de permiso de aprendizaje deben tener al menos 15 años y 6 meses.",
      "Los titulares de licencia intermedia menores de 16 años y medio no pueden conducir entre las 10:00 PM y las 5:00 AM."
    ],
    neighboringSlugs: ["kansas", "missouri", "arkansas", "texas", "new-mexico", "colorado"],
    onlineTestInfo: "Sí. Service Oklahoma ofrece el examen escrito en línea y en persona. Tienes dos intentos en línea y después debes examinarte en persona."
  },
  OR: {
    retakeWaitTime: "1 día",
    retakeInfo: "Puedes tomar un examen de conocimientos en línea dos veces en cualquier período de 24 horas. Después de cuatro intentos en línea, te examinas en una oficina del DMV.",
    handbookUrl: "https://www.oregon.gov/odot/dmv/pages/driverid/manual.aspx",
    handbookName: "Oregon Driver Manual",
    notableRules: [
      "Los titulares de permiso deben registrar 50 horas de conducción supervisada (10 de noche) y mantener el permiso por al menos 6 meses.",
      "Los titulares de licencia provisional menores de 18 años no pueden llevar pasajeros menores de 20 años durante los primeros 6 meses."
    ],
    neighboringSlugs: ["washington", "idaho", "nevada", "california"],
    onlineTestInfo: "Sí. El DMV de Oregon ofrece el examen de conocimientos en línea, con una computadora de escritorio o portátil con cámara web. Los menores de 18 años necesitan un supervisor de 21 años o más."
  },
  PA: {
    retakeWaitTime: "1 día",
    retakeInfo: "Si repruebas el examen de conocimientos de Pennsylvania, puedes repetirlo el siguiente día hábil.",
    handbookUrl: "https://www.dot.state.pa.us/Public/DVSPubsForms/BDL/BDL%20Manuals/Manuals/PA%20Drivers%20Manual%20By%20Chapter/English/PUB%2095.pdf",
    handbookName: "Pennsylvania Driver's Manual",
    notableRules: [
      "Los titulares de permiso deben registrar 65 horas de conducción supervisada (10 de noche, 5 en mal clima).",
      "Los titulares de licencia junior no pueden conducir entre las 11:00 PM y las 5:00 AM."
    ],
    neighboringSlugs: ["new-york", "new-jersey", "delaware", "maryland", "ohio"],
    onlineTestInfo: "No. El examen de conocimientos de Pennsylvania se administra en los centros de licencias de conducir de PennDOT."
  },
  RI: {
    retakeWaitTime: "1 día",
    retakeInfo: "Consulta con el DMV de Rhode Island el tiempo de espera y la tarifa para repetir el examen. Tigertest aún no los ha confirmado con una fuente oficial.",
    handbookUrl: "https://dmv.ri.gov/licenses-permits-ids/licenses-permits/drivers-manual",
    handbookName: "Rhode Island Driver's Manual",
    notableRules: [
      "Rhode Island requiere que los titulares de permiso de aprendizaje tengan al menos 16 años.",
      "Los titulares de permiso deben mantener el permiso por al menos 6 meses antes de tomar el examen práctico de manejo.",
      "Los titulares de licencia provisional limitada menores de 18 años no pueden conducir entre la 1:00 AM y las 5:00 AM."
    ],
    neighboringSlugs: ["connecticut", "massachusetts"],
    onlineTestInfo: "Consulta con el DMV de Rhode Island. Las reglas sobre exámenes en línea cambian con frecuencia, y Tigertest aún no ha confirmado la regla actual de Rhode Island con una fuente oficial."
  },
  SC: {
    retakeWaitTime: "1 día",
    retakeInfo: "Consulta con el DMV de South Carolina el tiempo de espera y la tarifa para repetir el examen. Tigertest aún no los ha confirmado con una fuente oficial.",
    handbookUrl: "https://www.scdmvonline.com/Driver-Services/Drivers-License/Drivers-License-Manual",
    handbookName: "South Carolina Driver's Manual",
    notableRules: [
      "South Carolina requiere que los titulares de permiso mantengan el permiso por al menos 180 días antes de tomar el examen práctico de manejo.",
      "Los titulares de licencia condicional menores de 17 años no pueden conducir entre la medianoche y las 6:00 AM.",
      "Los conductores menores de 18 años no pueden llevar más de 2 pasajeros menores de 21 años que no sean familiares."
    ],
    neighboringSlugs: ["north-carolina", "georgia"],
    onlineTestInfo: "El examen de conocimientos de South Carolina se toma en una sucursal del SCDMV. Llega antes de las 4 p.m."
  },
  SD: {
    retakeWaitTime: "1 día",
    retakeInfo: "Consulta con el DPS de South Dakota el tiempo de espera y la tarifa para repetir el examen. Tigertest aún no los ha confirmado con una fuente oficial.",
    handbookUrl: "https://dps.sd.gov/driver-licensing/south-dakota-driver-license-manual",
    handbookName: "South Dakota Driver License Manual",
    notableRules: [
      "Los titulares de permiso deben aprobar tanto un examen escrito como uno de visión antes de recibir su permiso de instrucción."
    ],
    neighboringSlugs: ["north-dakota", "minnesota", "iowa", "nebraska", "wyoming", "montana"],
    onlineTestInfo: "Consulta con el DPS de South Dakota. Las reglas sobre exámenes en línea cambian con frecuencia, y Tigertest aún no ha confirmado la regla actual de South Dakota con una fuente oficial."
  },
  TN: {
    retakeWaitTime: "7 días",
    retakeInfo: "Tras reprobar el examen en línea, debes esperar 24 horas. Puedes tomar el examen en línea dos veces como máximo.",
    handbookUrl: "https://www.tn.gov/safety/driver-services/classd/dlmanual.html",
    handbookName: "Tennessee Comprehensive Driver License Manual",
    notableRules: [
      "Tennessee requiere que los titulares de permiso mantengan el permiso por al menos 180 días antes de tomar el examen práctico de manejo.",
      "Los titulares de licencia restringida intermedia menores de 18 años no pueden conducir entre las 11:00 PM y las 6:00 AM.",
      "Tennessee requiere 50 horas de conducción supervisada (10 de noche) para titulares de permiso menores de 18 años."
    ],
    neighboringSlugs: ["kentucky", "virginia", "north-carolina", "georgia", "alabama", "mississippi", "arkansas"],
    onlineTestInfo: "Sí, para edades de 15 a 17 años. Un padre o tutor legal supervisa el examen en línea en casa. Los demás se examinan en un centro de servicios para conductores."
  },
  TX: {
    retakeWaitTime: "1 día",
    retakeInfo: "Consulta con el DPS de Texas el tiempo de espera y la tarifa para repetir el examen. Tigertest aún no los ha confirmado con una fuente oficial.",
    handbookUrl: "https://www.dps.texas.gov/section/driver-license/texas-driver-handbook",
    handbookName: "Texas Driver Handbook",
    notableRules: [
      "Texas requiere completar el curso Impact Texas Drivers (iTD), un curso gratuito en línea de concientización sobre la conducción distraída.",
      "Texas requiere 30 horas de instrucción en aula y 44 horas de entrenamiento al volante para conductores menores de 25 años.",
      "Los titulares de licencia provisional menores de 18 años no pueden conducir entre la medianoche y las 5:00 AM ni llevar más de 1 pasajero menor de 21 años."
    ],
    neighboringSlugs: ["new-mexico", "oklahoma", "arkansas", "louisiana"],
    onlineTestInfo: "Sí, Texas permite que el examen de conocimientos se tome en línea a través de proveedores aprobados de cursos de educación vial para solicitantes primerizos menores de 25 años."
  },
  UT: {
    retakeWaitTime: "1 día",
    retakeInfo: "Puedes tomar el examen escrito de Utah dos veces en un día. Después de tres reprobaciones pagas una segunda tarifa.",
    handbookUrl: "https://dld.utah.gov/driver-resources/driver-handbooks/",
    handbookName: "Utah Driver Handbook",
    notableRules: [
      "Utah fija su límite de DUI en un BAC de 0.05%, menor que el límite de 0.08% que usan la mayoría de los estados.",
      "El examen escrito de Utah tiene 50 preguntas y requiere un 80% para aprobar.",
      "Los titulares de permiso deben registrar 40 horas de conducción supervisada (10 de noche) antes del examen práctico de manejo."
    ],
    neighboringSlugs: ["idaho", "wyoming", "colorado", "new-mexico", "arizona", "nevada"],
    onlineTestInfo: "Consulta con el DLD de Utah. Las reglas sobre exámenes en línea cambian con frecuencia, y Tigertest aún no ha confirmado la regla actual de Utah con una fuente oficial."
  },
  VT: {
    retakeWaitTime: "1 día",
    retakeInfo: "Consulta con el DMV de Vermont el tiempo de espera y la tarifa para repetir el examen. Tigertest aún no los ha confirmado con una fuente oficial.",
    handbookUrl: "https://dmv.vermont.gov/licenses/drivers-license/manual",
    handbookName: "Vermont Driver's Manual",
    notableRules: [
      "Vermont requiere que los titulares de permiso menores de 18 años mantengan el permiso por al menos 12 meses.",
      "Los conductores nuevos menores de 18 años no pueden llevar pasajeros menores de 20 años (excepto familiares) durante los primeros 6 meses.",
      "El examen práctico de manejo de Vermont incluye un componente de conducción invernal cuando las condiciones lo ameritan."
    ],
    neighboringSlugs: ["new-hampshire", "massachusetts", "new-york"],
    onlineTestInfo: "Consulta con el DMV de Vermont. Las reglas sobre exámenes en línea cambian con frecuencia, y Tigertest aún no ha confirmado la regla actual de Vermont con una fuente oficial."
  },
  VA: {
    retakeWaitTime: "15 días",
    retakeInfo: "Si eres menor de 18 años, debes esperar 15 días completos para repetir el examen. Si tienes 18 años o más, puedes examinarte una vez al día. Tras tres reprobaciones, debes completar la parte teórica de un curso de formación de conductores.",
    handbookUrl: "https://www.dmv.virginia.gov/drivers/manuals.asp",
    handbookName: "Virginia Driver's Manual",
    notableRules: [
      "Virginia requiere que los titulares de permiso mantengan el permiso por al menos 9 meses antes de tomar el examen práctico de manejo.",
      "Virginia requiere 45 horas de conducción supervisada (15 de noche).",
      "El permiso de aprendizaje de Virginia puede obtenerse a los 15 años y 6 meses, y el examen escrito debe aprobarse antes de que se emita el permiso."
    ],
    neighboringSlugs: ["maryland", "district-of-columbia", "west-virginia", "kentucky", "north-carolina"],
    onlineTestInfo: "El examen de conocimientos de Virginia se toma en una computadora en un centro de servicio al cliente del DMV o en un aula de una escuela secundaria participante."
  },
  WA: {
    retakeWaitTime: "1 día",
    retakeInfo: "Si no apruebas, puede haber un período de espera antes de repetir el examen. Pregunta en tu centro de exámenes.",
    handbookUrl: "https://www.dol.wa.gov/driver-licenses-permits-ids/drivers-guide",
    handbookName: "Washington Driver Guide",
    notableRules: [
      "Washington requiere una licencia intermedia (IDL) para todos los conductores nuevos menores de 18 años, con restricciones de pasajeros y conducción nocturna.",
      "Los titulares de permiso deben mantener el permiso por al menos 6 meses y completar un entrenamiento de conducción aprobado.",
      "Washington requiere un mínimo de 50 horas de práctica de conducción supervisada (10 de noche)."
    ],
    neighboringSlugs: ["oregon", "idaho"],
    onlineTestInfo: "Programa el examen de conocimientos de Washington en un centro de capacitación y exámenes de conducir."
  },
  WV: {
    retakeWaitTime: "1 día",
    retakeInfo: "Consulta con el DMV de West Virginia el tiempo de espera y la tarifa para repetir el examen. Tigertest aún no los ha confirmado con una fuente oficial.",
    handbookUrl: "https://transportation.wv.gov/DMV/Drivers-Licensing/Pages/Drivers-Licensing.aspx",
    handbookName: "West Virginia Driver's Licensing Handbook",
    notableRules: [
      "West Virginia usa un programa de Licencia de Conducir Gradual (GDL) con licencias de Nivel 1 (permiso de instrucción), Nivel 2 (intermedia) y Nivel 3 (completa).",
      "Los titulares de permiso de Nivel 1 deben mantener el permiso hasta los 16 años antes de poder actualizarlo.",
      "Los conductores de Nivel 2 menores de 18 años no pueden conducir entre las 10:00 PM y las 5:00 AM."
    ],
    neighboringSlugs: ["ohio", "pennsylvania", "maryland", "virginia", "kentucky"],
    onlineTestInfo: "Consulta con el DMV de West Virginia. Las reglas sobre exámenes en línea cambian con frecuencia, y Tigertest aún no ha confirmado la regla actual de West Virginia con una fuente oficial."
  },
  WI: {
    retakeWaitTime: "1 día",
    retakeInfo: "Puedes repetir el examen no antes del día siguiente, hasta cinco veces en un año. En línea, tienes dos intentos.",
    handbookUrl: "https://wisconsindot.gov/Pages/dmv/teen-driver/yr-fsrt-lcns/study-guide.aspx",
    handbookName: "Wisconsin Motorists' Handbook",
    notableRules: [
      "Los titulares de permiso deben mantener el permiso por al menos 6 meses y registrar 30 horas de conducción supervisada (10 de noche).",
      "Los titulares de licencia provisional menores de 18 años tienen toque de queda a la medianoche durante los primeros 9 meses."
    ],
    neighboringSlugs: ["michigan", "minnesota", "iowa", "illinois"],
    onlineTestInfo: "Sí, para edades de 15 a 17 años. Un padre o tutor debe supervisar el examen en línea. Los demás se examinan en un centro de servicio del DMV."
  },
  WY: {
    retakeWaitTime: "1 día",
    retakeInfo: "Consulta con el WYDOT de Wyoming el tiempo de espera y la tarifa para repetir el examen. Tigertest aún no los ha confirmado con una fuente oficial.",
    handbookUrl: "https://www.dot.state.wy.us/home/driver_license_records/manuals.html",
    handbookName: "Wyoming Rules of the Road",
    notableRules: [
      "Wyoming permite permisos de aprendizaje a los 15 años con consentimiento de los padres.",
      "Los titulares de permiso deben completar un curso de educación vial aprobado por el estado o práctica de conducción supervisada."
    ],
    neighboringSlugs: ["montana", "south-dakota", "nebraska", "colorado", "utah", "idaho"],
    onlineTestInfo: "Consulta con el WYDOT de Wyoming. Las reglas sobre exámenes en línea cambian con frecuencia, y Tigertest aún no ha confirmado la regla actual de Wyoming con una fuente oficial."
  }
};

export function getStateLandingInfoEs(code: string): StateLandingInfo | undefined {
  return stateLandingDataEs[code];
}
