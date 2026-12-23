// Public, Spanish-language study advice. Keep the issuer's format separate
// from Tigertest's test lengths, which come from the localized exam config.
type LandingContent = {
  name: string;
  intro: string;
  format: string;
  example: string;
  source?: string;
};

export const SPANISH_LANDING_CONTENT: Record<string, LandingContent> = {
  aws: {
    name: "AWS Cloud Practitioner",
    intro: "Repasa los servicios básicos de AWS, la seguridad y la facturación en la nube.",
    format: "AWS Certified Cloud Practitioner (CLF-C02) incluye 65 preguntas en 90 minutos. AWS ofrece el examen en español de Latinoamérica y de España. Esta práctica sirve para ambas variantes. En la prueba oficial traducida, puedes alternar al inglés para comprobar un término técnico.",
    example: "Si una tienda guarda facturas en Amazon S3, AWS se encarga de proteger la infraestructura física. La tienda decide qué personas pueden leer las facturas y configura los permisos. Identificar quién controla cada tarea ayuda a aplicar el modelo de responsabilidad compartida.",
  },
  awsaif: {
    name: "AWS AI Practitioner",
    intro: "Explora el aprendizaje automático, la IA generativa y el uso responsable de modelos en AWS.",
    format: "AWS Certified AI Practitioner (AIF-C01) incluye 65 preguntas en 90 minutos. El examen está disponible en español de Latinoamérica y de España. Aquí puedes practicar para las dos variantes. En la prueba oficial traducida, puedes alternar al inglés para comprobar un término técnico.",
    example: "Una empresa quiere que un asistente conteste a partir de sus políticas internas, que cambian cada mes. Con la generación aumentada por recuperación (RAG), el asistente puede consultar los documentos vigentes antes de redactar la respuesta.",
  },
  awsdva: {
    name: "AWS Developer Associate",
    intro: "Practica el desarrollo, las pruebas y la implementación de aplicaciones en AWS.",
    format: "AWS Certified Developer - Associate (DVA-C03) consta de 65 preguntas en 130 minutos. Puedes presentarlo en español de Latinoamérica. La prueba incluye preguntas con una o varias respuestas correctas. En la prueba oficial traducida, puedes alternar al inglés para comprobar un término técnico.",
    example: "Una función de AWS Lambda recibe dos veces el mismo pedido. Si guarda el identificador del pedido y comprueba si ya se procesó, puede evitar que un reintento produzca un segundo cobro. Esa propiedad se llama idempotencia.",
  },
  awssaa: {
    name: "AWS Solutions Architect Associate",
    intro: "Diseña soluciones seguras y resistentes en AWS según el rendimiento y el costo requeridos.",
    format: "AWS Certified Solutions Architect - Associate (SAA-C03) incluye 65 preguntas en 130 minutos. AWS ofrece la prueba en español de Latinoamérica y de España. Estos ejercicios sirven para las dos variantes. En la prueba oficial traducida, puedes alternar al inglés para comprobar un término técnico.",
    example: "Si una aplicación debe seguir disponible cuando falla una zona de disponibilidad, distribuye las instancias entre varias zonas y usa un balanceador de carga para enviar tráfico a las que siguen en servicio.",
  },
  awssap: {
    name: "AWS Solutions Architect Professional",
    intro: "Evalúa diseños de arquitectura, migraciones y planes de continuidad en AWS.",
    format: "AWS Certified Solutions Architect - Professional (SAP-C03) consta de 75 preguntas en 180 minutos. Se ofrece en español de Latinoamérica. Los casos combinan requisitos de seguridad, costos y continuidad del negocio. En la prueba oficial traducida, puedes alternar al inglés para comprobar un término técnico.",
    example: "Una organización necesita recuperar una aplicación en 30 minutos y acepta perder hasta 5 minutos de datos. El primer límite corresponde al objetivo de tiempo de recuperación (RTO) y el segundo al objetivo de punto de recuperación (RPO). Evalúa cada diseño con ambos límites.",
  },
  ged: {
    name: "GED",
    intro: "Repasa matemáticas, lectura y escritura, ciencias y estudios sociales.",
    format: "El GED se divide en cuatro materias. Puedes presentarlas por separado y necesitas al menos 145 puntos en cada una. Consulta las reglas de tu estado para saber qué opciones tienes en español. Los simulacros son más cortos y no incluyen el ensayo.",
    example: "Si un artículo de 80 dólares tiene un descuento del 25 %, multiplica 80 por 0,25. El descuento es de 20 dólares. Si te preguntan cuánto pagas, todavía falta restar esos 20 al precio inicial.",
  },
  hiset: {
    name: "HiSET",
    intro: "Practica lectura, escritura, matemáticas, ciencias y estudios sociales.",
    format: "El HiSET tiene cinco pruebas. En la de lectura en español dispones de 80 minutos para 50 preguntas. La de escritura incluye un ensayo. Aquí puedes practicar versiones abreviadas al ritmo de la prueba en español, sin el ensayo.",
    example: "Cuando una pregunta te pida la idea principal, resume el texto en una oración. Luego descarta las opciones que solo explican un ejemplo o un párrafo.",
  },
  mapgrowth: {
    name: "MAP Growth",
    intro: "Practica matemáticas y lectura en español para los grados 2 a 5.",
    format: "MAP Growth de NWEA adapta las preguntas a las respuestas de cada estudiante y no tiene límite de tiempo. En Tigertest las preguntas son fijas. Matemáticas y lectura están en español. La sección de uso del idioma (Language Usage) sigue en inglés.",
    example: "Pide al estudiante que dibuje dos barras del mismo largo y coloree la mitad de una y dos cuartos de la otra. ¿Qué observa al compararlas? Explicar el dibujo ayuda a reconocer fracciones equivalentes.",
  },
  lsat: {
    name: "LSAT",
    intro: "Analiza argumentos y compara textos para preparar el LSAT de Puerto Rico.",
    format: "El LSAT en español tiene una convocatoria específica para la admisión a las facultades de Derecho participantes en Puerto Rico. Consulta con tu facultad si acepta ese resultado. Aquí practicas dos secciones de razonamiento lógico y una de comprensión de lectura, de 35 minutos cada una.",
    example: "Si un argumento atribuye un aumento en ventas a un anuncio, busca otra causa posible. Una rebaja simultánea podría explicar el cambio y debilitar la conclusión.",
    source: "https://www.lsac.org/lsat/register-lsat/spanish-lsat",
  },
  secplus: {
    name: "CompTIA Security+",
    intro: "Practica la detección de amenazas, los controles y la respuesta a incidentes.",
    format: "La versión SY0-701 de Security+ de CompTIA incluye hasta 90 preguntas en 90 minutos. Combina preguntas de selección con tareas prácticas. Aquí ensayas estas tareas al relacionar elementos y ordenar pasos.",
    example: "Si una empresa necesita recuperar archivos borrados por error, busca una medida que permita restaurarlos. Una copia de seguridad con versiones anteriores cumple ese objetivo. Cifrar los archivos protege su contenido, pero no recupera lo borrado.",
    source: "https://www.comptia.org/en-us/certifications/security/v7/",
  },
  cysa: {
    name: "CompTIA CySA+",
    intro: "Interpreta registros, prioriza vulnerabilidades y evalúa incidentes.",
    format: "La versión CS0-004 de CySA+ de CompTIA incluye hasta 85 preguntas en 165 minutos. Se evalúan las operaciones de seguridad, la gestión de vulnerabilidades, la respuesta a incidentes y la comunicación de los resultados.",
    example: "Antes de ordenar eventos de dos registros, comprueba que las horas estén en la misma zona horaria. Si un sistema usa la hora local y el otro UTC, la secuencia aparente puede ser incorrecta.",
  },
  cissp: {
    name: "CISSP",
    intro: "Repasa los ocho dominios de seguridad de la certificación CISSP de ISC2.",
    format: "El CISSP de ISC2 es adaptativo. Presenta entre 100 y 150 preguntas en un máximo de tres horas. Los simulacros usan preguntas fijas para que puedas comparar tus resultados por dominio.",
    example: "Cuando un caso trate de datos confidenciales, identifica quién decide cómo clasificarlos y quién aplica los controles. El propietario de los datos fija la clasificación y el custodio implementa las medidas correspondientes.",
  },
  cism: {
    name: "CISM",
    intro: "Toma decisiones sobre gobierno de la seguridad, riesgos e incidentes.",
    format: "El CISM de ISACA consta de 150 preguntas de opción múltiple y dura cuatro horas. En Tigertest cada simulacro tiene la mitad de preguntas y mantiene el mismo ritmo.",
    example: "Si te piden justificar un programa de seguridad ante la dirección, vincula las medidas al objetivo de la empresa. Para una tienda en línea, las horas de venta que se perderían por una caída explican el riesgo en términos de negocio.",
  },
  crisc: {
    name: "CRISC",
    intro: "Evalúa riesgos tecnológicos y elige controles según su impacto en el negocio.",
    format: "El CRISC de ISACA tiene 150 preguntas de opción múltiple en cuatro horas. Los simulacros duran la mitad y mantienen el tiempo por pregunta del examen.",
    example: "Una interrupción puede costar 50 000 dólares. Si se espera una cada cinco años, la pérdida anual esperada es de 10 000 dólares. Compara esa cifra con el costo del control y con el riesgo que quedaría al aplicarlo.",
  },
  netplus: {
    name: "CompTIA Network+",
    intro: "Repasa protocolos, redes inalámbricas y diagnóstico de fallos de conexión.",
    format: "El examen Network+ N10-009 de CompTIA tiene hasta 90 preguntas en 90 minutos. Combina preguntas de selección con tareas prácticas. Para ensayar estas tareas puedes ordenar procedimientos y relacionar dispositivos con sus funciones.",
    example: "Si un equipo llega a un servicio por su dirección IP, pero no por su nombre, comprueba la resolución DNS. La conexión por IP ya te da una pista sobre qué parte de la comunicación funciona.",
  },
  snowpro: {
    name: "SnowPro Core",
    intro: "Practica la carga, el almacenamiento y la consulta de datos en Snowflake.",
    format: "SnowPro Core COF-C03 de Snowflake incluye 100 preguntas en 115 minutos. Algunas admiten más de una respuesta. Los simulacros tienen la mitad de preguntas.",
    example: "Dos equipos ejecutan muchas consultas al mismo tiempo y uno tiene que esperar. Asignar a cada equipo un almacén virtual independiente permite separar los recursos de cómputo sin duplicar los datos.",
  },
  az900: {
    name: "AZ-900",
    intro: "Aprende a elegir servicios de Azure y repasa los fundamentos de la nube.",
    format: "Microsoft concede 45 minutos para el AZ-900 de Azure Fundamentals. Evalúa conceptos de nube, arquitectura y servicios de Azure, administración y gobernanza. La cantidad de preguntas puede variar. Microsoft ofrece el examen en español.",
    example: "Si solo quieres publicar una aplicación web y dejar que Microsoft mantenga el sistema operativo, considera Azure App Service. En una máquina virtual, tu equipo también tendría que administrar ese sistema.",
  },
  az104: {
    name: "AZ-104",
    intro: "Repasa identidades, almacenamiento, redes y supervisión en Azure.",
    format: "El AZ-104 de Microsoft para administradores de Azure dura 100 minutos. Evalúa cómo se configuran, administran y supervisan los recursos. La cantidad de preguntas puede variar. Microsoft ofrece el examen en español.",
    example: "Si una persona solo necesita consultar los recursos de un grupo, asigna el rol Lector en ese grupo. Así limitas tanto las operaciones permitidas como el alcance del permiso.",
  },
  dp900: {
    name: "DP-900",
    intro: "Distingue los datos relacionales, los no relacionales y el análisis en Azure.",
    format: "Microsoft concede 45 minutos para el DP-900 de Azure Data Fundamentals. Evalúa conceptos de datos, servicios de almacenamiento y cargas de trabajo analíticas.",
    example: "Registrar una venta y resumir todas las ventas del año son tareas distintas. La primera exige una transacción fiable. La segunda exige procesar muchos registros para calcular un total.",
  },
  sc900: {
    name: "SC-900",
    intro: "Practica conceptos de identidad, cumplimiento y seguridad en la nube de Microsoft.",
    format: "El SC-900 de Microsoft dura 45 minutos. Evalúa los fundamentos de seguridad, cumplimiento e identidad y las funciones de productos como Microsoft Entra, Defender y Purview.",
    example: "Al iniciar sesión, demostrar quién eres es autenticación. Cuando el sistema decide si puedes abrir un informe, está comprobando tu autorización.",
  },
  ccst: {
    name: "Cisco CCST Networking",
    intro: "Repasa direcciones IP, dispositivos de red y problemas de conectividad.",
    format: "Cisco identifica el examen CCST Networking con el código 100-150. La prueba dura 50 minutos y evalúa conceptos de redes, direccionamiento, infraestructura, diagnóstico y seguridad básica.",
    example: "Para enviar datos a un equipo de otra red, el dispositivo entrega la trama a su puerta de enlace. Dibuja el recorrido hasta el enrutador y distingue la dirección IP de destino de la dirección MAC del primer salto.",
  },
  ai901: {
    name: "AI-901",
    intro: "Repasa los fundamentos de IA en Azure y las herramientas de Microsoft Foundry.",
    format: "Microsoft concede 45 minutos para el AI-901 de Azure AI Fundamentals. El examen abarca conceptos y capacidades de la inteligencia artificial y la implementación de soluciones con Microsoft Foundry.",
    example: "Para procesar una factura, distingue leer el texto de identificar el importe total. El reconocimiento óptico de caracteres extrae las palabras y un modelo de análisis de documentos puede relacionarlas con campos concretos.",
  },
  pl900: {
    name: "PL-900",
    intro: "Elige herramientas de Microsoft Power Platform según la tarea de negocio.",
    format: "El PL-900 de Microsoft dura 45 minutos. Evalúa el valor de Power Platform para las empresas y el uso de aplicaciones, datos y automatizaciones.",
    example: "Una empresa necesita registrar solicitudes y avisar a quien las aprueba. Power Apps permite crear el formulario. Un flujo de Power Automate puede enviar el aviso cuando se registre una solicitud.",
  },
  sc200: {
    name: "SC-200",
    intro: "Investiga alertas y busca amenazas con Microsoft Sentinel y Defender.",
    format: "El SC-200 de Microsoft para analistas de operaciones de seguridad dura 100 minutos. Evalúa la administración del entorno de seguridad, la respuesta a incidentes y la búsqueda de amenazas.",
    example: "Si varias alertas corresponden al mismo usuario y al mismo dispositivo, compara las horas y las entidades implicadas. Esa relación te ayudará a decidir si forman parte de un mismo incidente.",
  },
  gcdl: {
    name: "Google Cloud Digital Leader",
    intro: "Relaciona los servicios de Google Cloud con necesidades de negocio.",
    format: "La versión estándar del examen Cloud Digital Leader de Google incluye entre 50 y 60 preguntas en 90 minutos. Abarca transformación digital, datos, IA, infraestructura, seguridad y operaciones. Google ofrece el examen en español; confirma el idioma al reservar.",
    example: "Una cadena de tiendas quiere analizar años de ventas con SQL sin mantener servidores. BigQuery permite hacer ese análisis. Cloud Storage sirve para guardar los archivos de origen.",
  },
  pmp: {
    name: "PMP",
    intro: "Resuelve casos de dirección de proyectos predictivos, ágiles e híbridos.",
    format: "El examen PMP del PMI vigente desde julio de 2026 tiene 180 preguntas y 240 minutos de trabajo. Abarca personas, procesos y entorno empresarial. Cada simulacro tiene la mitad de preguntas.",
    example: "Un cliente pide una función adicional en un proyecto con alcance aprobado. Antes de prometer una fecha, analiza el efecto del cambio en el costo, el plazo y los riesgos y sigue el proceso de control de cambios.",
  },
  pmiacp: {
    name: "PMI-ACP",
    intro: "Practica decisiones de liderazgo ágil, gestión del producto y entrega de valor.",
    format: "El PMI-ACP del PMI tiene 120 preguntas y dura tres horas. Los casos tratan de mentalidad ágil, liderazgo, producto y entrega. Aquí cada simulacro dura 90 minutos.",
    example: "Si el equipo inicia muchas tareas y termina pocas, mira en qué etapa se acumula el trabajo. Limitar las tareas en curso permite concentrar el esfuerzo en terminar las que ya están abiertas.",
  },
  capm: {
    name: "CAPM",
    intro: "Repasa la gestión de proyectos, los métodos ágiles y el análisis de negocio.",
    format: "El examen CAPM del PMI tiene 150 preguntas en tres horas. Evalúa fundamentos de gestión de proyectos, enfoques predictivos, métodos ágiles y análisis de negocio.",
    example: "La posible demora de un proveedor es un riesgo. Si ya pasó la fecha de entrega y el pedido sigue pendiente, el equipo debe gestionar el problema y evaluar su impacto en el cronograma.",
  },
  itil: {
    name: "ITIL 4 Foundation",
    intro: "Aplica los principios y las prácticas de gestión de servicios de TI.",
    format: "ITIL 4 Foundation de PeopleCert incluye 40 preguntas de opción múltiple en 60 minutos. Se aprueba con 26 respuestas correctas. Esta práctica corresponde a la versión 4.",
    example: "Cuando el correo deja de funcionar, la gestión de incidentes busca restablecerlo cuanto antes. La gestión de problemas investiga la causa y ayuda a evitar que la interrupción se repita.",
  },
  istqb: {
    name: "ISTQB CTFL",
    intro: "Repasa técnicas de diseño de pruebas de software y gestión de defectos.",
    format: "El CTFL 4.0 de ISTQB consta de 40 preguntas y exige 26 aciertos para aprobar. El tiempo estándar es de 60 minutos. Confirma el idioma y el horario con tu proveedor de examen.",
    example: "Un campo acepta edades enteras entre 18 y 65 años. Para comprobar ambos límites con dos valores por límite, prueba 17 y 18 en el extremo inferior y 65 y 66 en el superior.",
  },
  prince2: {
    name: "PRINCE2 7 Foundation",
    intro: "Practica los principios, las prácticas y los procesos de PRINCE2 7.",
    format: "El examen PRINCE2 7 Foundation de PeopleCert incluye 60 preguntas de opción múltiple en 60 minutos. Necesitas al menos 36 respuestas correctas para aprobar.",
    example: "Si el responsable del proyecto prevé superar la tolerancia de costo de una etapa, debe informar a la junta de proyecto. Identificar quién puede autorizar una excepción ayuda a aplicar la gestión por excepción.",
  },
  isc2cc: {
    name: "ISC2 CC",
    intro: "Estudia controles de acceso, seguridad de redes y respuesta a incidentes.",
    format: "El examen Certified in Cybersecurity (CC) de ISC2 es adaptativo. Incluye de 100 a 125 preguntas en un máximo de dos horas. Los simulacros utilizan una serie fija de preguntas.",
    example: "Una contraseña y un PIN son dos datos que conoces. Para añadir un segundo factor de autenticación puedes usar algo que posees, como una llave de seguridad.",
  },
  sscp: {
    name: "ISC2 SSCP",
    intro: "Aplica controles de seguridad a sistemas, redes y operaciones diarias.",
    format: "El examen SSCP de ISC2 abarca siete dominios y es adaptativo. Incluye entre 100 y 125 preguntas en dos horas. En Tigertest el conjunto de preguntas de cada simulacro es fijo.",
    example: "Si una persona cambia de departamento, revisa primero qué permisos necesita en su nuevo puesto. Retira los accesos que ya no correspondan para evitar que acumule privilegios.",
  },
};
