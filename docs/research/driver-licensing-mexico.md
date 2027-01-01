# Licencias de conducir en México

Corte del 1 de enero de 2027. No hay un examen nacional en esta propuesta. Los cinco candidatos pasaron la búsqueda de duplicados. Solo Guanajuato tipo A se incluye en el piloto de 120 preguntas.

## Jalisco, automovilista B2

[Fuentes y exclusiones](mxjal/sources.md) · [Fichas de trabajo](mxjal/facts.py) · [Distribución tentativa](mxjal/spec.json)

La distribución de cuatro prácticas de 50 es una propuesta de estudio de Tigertest. SETRAN no confirmó extensión, tiempos, ponderaciones ni calificación de corte. El art. 119 del reglamento incluye al conductor en la capacidad de los vehículos. B1 y B2 se traslapan, así que un vehículo de ocho plazas no identifica una sola licencia.

Un segundo lector cotejó las 73 fichas con el reglamento. Se precisaron el tipo de comitiva y transporte, las condiciones del cruce peatonal y de circulación ciclista, la luz ámbar, las excepciones de velocidad, el número de carriles, el estacionamiento de bicicletas y los anclajes. Queda pendiente comprobar las reformas de 2026 sobre circulación ciclista, movilidad eléctrica e intimidación vial antes de usar estas fichas. No se han aprobado reactivos.

| Área | Fichas reunidas | Mínimo para la distribución propuesta |
|---|---:|---:|
| Prioridades y movilidad | 18 | 32 |
| Señales de tránsito | 20 | 29 |
| Circulación y estacionamiento | 17 | 32 |
| Seguridad y vehículo | 18 | 29 |

Para repetir la revisión desde la raíz del proyecto, ejecutar los dos comandos. El primero valida el formato del registro. El segundo detecta que aún faltan fichas. El archivo de distribución solo define los conteos para esta comprobación.

```sh
python3 -I tools/check_sources.py --file docs/research/mxjal/sources.md --new
python3 -I tools/fastbuild/check_facts.py docs/research/mxjal
```

No usar cifras de velocidad ni inventar el significado de señales a partir de su nombre. Falta cotejar la [norma de señalización](https://platiica.economia.gob.mx/normalizacion/nom-034-sct2-sedatu-2022/) y el [manual publicado en 2024](https://sidof.segob.gob.mx/notas/docFuente/5734040) con las normas técnicas a las que remite el artículo 122.2 del reglamento estatal.

## Ciudad de México, licencia permanente por primera vez

La [Secretaría de Administración y Finanzas](https://www.finanzas.cdmx.gob.mx/comunicacion/noticias/congreso-de-la-ciudad-de-mexico-aprobo-el-paquete-economico-2027) anunció un plazo hasta el 30 de abril de 2027 para concluir trámites con pago previo al cierre de 2026. El [dictamen](https://www.congresocdmx.gob.mx/media/documentos/00232a369b7e5b8332b2bae030d5741f748ae83e.pdf) distingue la derogación y el régimen transitorio. No se confirmó que se siga aplicando el examen inicial en ese plazo. Este aviso de cierre no acredita un examen ordinario de tipo A. La [nota de la Jefatura de Gobierno](https://jefaturadegobierno.cdmx.gob.mx/comunicacion/nota/paga-hoy-y-recoge-tu-licencia-permanente-hasta-el-30-de-abril-de-2027) devolvió HTTP 503 por fallo de conexión al servidor de origen. La [guía enlazada](https://app.semovi.cdmx.gob.mx/guia-curso-licencia/) devolvió la Ley de Movilidad con reforma de diciembre de 2021. No usarla como temario vigente.

## Otras entidades

- **Guanajuato, tipo A.** La [autoridad de licencias](https://seguridad.guanajuato.gob.mx/licencias_conducir/normativa/) sigue publicando los lineamientos de 2022 junto con las disposiciones de 2026. Su [página de licencias](https://seguridad.guanajuato.gob.mx/licencias_conducir/) enlaza la revisión de junio de 2025 del manual. La [segunda revisión](../../tools/next100/mxgto/README.md) confirma el formato y documenta por qué las fuentes revisadas no alcanzan para 200 reactivos distintos.
- **Puebla.** Los [lineamientos, p. 7](https://ojp.puebla.gob.mx/media/k2/attachments/Lineamientos_que_regulan_los_Protocolos_y_Procedimientos_para_la_obtenci%C3%B3n_de_Licencias_y_Permisos_para_Conducir_EV_15102025.pdf) especifican tres opciones y dos bloques, uno con imágenes de señales. El tiempo total es de diez minutos y el mínimo es de seis puntos. El [temario publicado el 15 de junio de 2026](https://www.puebla.gob.mx/index.php/noticias/item/24038-presenta-gobierno-estatal-guia-de-estudio-para-obtencion-de-licencias-de-conducir) remite a la [ley](https://ojp.puebla.gob.mx/legislacion-del-estado/item/6177-ley-de-movilidad-y-seguridad-vial-del-estado-de-puebla) y su [reglamento](https://ojp.puebla.gob.mx/legislacion-del-estado/item/8019-reglamento-de-la-ley-de-movilidad-y-seguridad-vial-del-estado-de-puebla). La plantilla de cuatro opciones no reproduce ese formato.
- **Estado de México.** Los [requisitos de 2026](https://smovilidad.edomex.gob.mx/sites/smovilidad.edomex.gob.mx/files/files/SEMOV%202026/Licencias%20costos%20y%20requisitos/Requisitos%20para%20el%20Tr%C3%A1mite%20de%20Licencias%20de%20Conducir%20de%20Servicio%20Particular%20y%20Permisos.pdf#page=1) exigen aprobar el examen de conocimientos para un trámite nuevo de automovilista particular. La [página de Movilidad](https://smovilidad.edomex.gob.mx/guia_examen) enlaza una [guía actualizada](https://smovilidad.edomex.gob.mx/sites/smovilidad.edomex.gob.mx/files/files/pdf/Licencias/guia/GuiadeExamenalReglamentodeTransito.pdf) conforme a la reforma del 10 de noviembre de 2025. Sustituye como referencia al archivo anterior. Es un cuestionario de cuatro páginas. Excluir tanto sus reactivos como las paráfrasis.

### Comprobaciones pendientes del Estado de México

El [reglamento estatal](https://legislacion.edomex.gob.mx/sites/legislacion.edomex.gob.mx/files/files/pdf/rgl/vig/rglvig079.pdf) y la [Ley de Movilidad y Seguridad Vial](https://legislacion.edomex.gob.mx/sites/legislacion.edomex.gob.mx/files/files/pdf/ley/vig/leyvig222.pdf) devolvieron HTTP 503 por tiempo de conexión agotado en legislacion.edomex.gob.mx. La página de la guía devolvió HTTP 500 desde la terminal. La versión indexada de la página permitió identificar el PDF de la guía, que se descargó con HTTP 200, igual que los requisitos.

Los textos indexados del reglamento y la ley tienen fechas de consulta distintas. El art. 106 bis del reglamento y el art. 8 de la ley dan umbrales de alcoholemia distintos. El art. 64 del reglamento tampoco distingue todas las clases de vías que distingue la ley. No citar cifras de esos textos sin contrastar las ediciones vigentes. No se verificaron el número de reactivos, el tiempo ni la calificación mínima. La longitud del cuestionario de estudio no establece la longitud del examen.


## Prueba de un banco más pequeño en Jalisco

Se probaron copias temporales de la distribución con los mismos 73 registros. El límite por área es la parte entera del número de fichas dividido entre 0.60. En conjunto admiten 30 + 33 + 28 + 30 = 121 reactivos en el conteo preliminar. Esto no certifica que sean distintos ni que la ley posterior conserve cada regla.

| Total | MOV, SEN, VIA, SEG | check_facts.py | check_bank.py --new --require-facts |
|---:|---|---|---|
| 100 | 26, 24, 26, 24 | Pasa | Falla por tamaño |
| 121 | 30, 33, 28, 30 | Pasa | Falla por tamaño |
| 146 | 36, 40, 34, 36 | Falla en las cuatro áreas | Falla por tamaño |

[El mínimo de 200](../../tools/evidence/minimum.py) rige por banco, no por simulacro. Se comprueba al planearlo, en la verificación independiente y al enviar cambios. El piloto aprobado para Guanajuato tipo A permite exactamente 120 preguntas como única excepción.

Se consultaron también el [manual de ciclismo urbano estatal](https://info.jalisco.gob.mx/sites/default/files/leyes/manual_de_ciclismo_urbano.pdf) y la [Ley General, art. 49](https://www.diputados.gob.mx/LeyesBiblio/pdf_mov/Ley_General_de_Movilidad_y_Seguridad_Vial.pdf). El archivo del manual es de 2016, anterior a las reformas ciclistas de 2026. Los mínimos federales no determinan por sí solos las reglas locales ni resuelven las discrepancias sobre velocidad.

### Acceso a fuentes

- Los archivos de la norma en www.gob.mx y del manual en www.sct.gob.mx, con destino final en www.gob.mx/sict, devolvieron HTTP 403 con mensaje de acceso denegado.
- Para la ley consolidada en congresoweb.congresojal.gob.mx, el túnel CONNECT devolvió 403 antes de recibir el documento. El reglamento del mismo dominio sí se descargó. El segundo lector pudo revisar la ley de forma independiente.
- La página de primera licencia en www.semovi.cdmx.gob.mx y el índice de leyes en congresogto.gob.mx devolvieron HTTP 503 por fallo de conexión al servidor de origen. No se identificó un fallo de resolución DNS.
