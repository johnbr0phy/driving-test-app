# Licencias de conducir en México

Corte del 1 de enero de 2027. No hay un examen nacional en esta propuesta. Los cinco candidatos pasaron la búsqueda de duplicados. Ninguno está habilitado en el catálogo.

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

La [Secretaría de Administración y Finanzas](https://www.finanzas.cdmx.gob.mx/comunicacion/noticias/congreso-de-la-ciudad-de-mexico-aprobo-el-paquete-economico-2027) anunció un plazo hasta el 30 de abril de 2027 para concluir trámites con pago previo al cierre de 2026. El [dictamen](https://www.congresocdmx.gob.mx/media/documentos/00232a369b7e5b8332b2bae030d5741f748ae83e.pdf) distingue la derogación y el régimen transitorio. No se confirmó que se siga aplicando el examen inicial en ese plazo. La [guía enlazada](https://app.semovi.cdmx.gob.mx/guia-curso-licencia/) devolvió la Ley de Movilidad con reforma de diciembre de 2021. No usarla como temario vigente.

## Otras entidades

- **Guanajuato, tipo A.** Las [disposiciones técnicas del 20 de marzo de 2026](https://seguridad.guanajuato.gob.mx/wp-content/uploads/2026/03/Disposiciones-tecnicas-para-la-expedicion-de-licencias-y-permisos-para-conducir.pdf) entraron en vigor al día siguiente. Los arts. 26 y 27 contemplan evaluación teórica y práctica y exenciones por cursos reconocidos. Los [lineamientos de 2022](https://pev.guanajuato.gob.mx/docs/normativa/lineamientos-generales.pdf), arts. 13 y 14, describen 30 preguntas aleatorias de opción múltiple y mínimo de 8.0 para A. Verificar la vigencia de esos lineamientos por separado. La abrogación del segundo transitorio se refiere a las disposiciones técnicas anteriores. El [manual de septiembre de 2024](https://seguridad.guanajuato.gob.mx/wp-content/uploads/2024/09/Manual-de-manejo-defensivo-V0924.pdf) es anterior a las [reformas estatales](https://congresogto.gob.mx/leyes/ley-de-movilidad-del-estado-de-guanajuato-y-sus-municipios). Falta conciliar sus reglas y señales con los textos vigentes.
- **Puebla.** Los [lineamientos, p. 7](https://ojp.puebla.gob.mx/media/k2/attachments/Lineamientos_que_regulan_los_Protocolos_y_Procedimientos_para_la_obtenci%C3%B3n_de_Licencias_y_Permisos_para_Conducir_EV_15102025.pdf) especifican tres opciones y dos bloques, uno con imágenes de señales. El tiempo total es de diez minutos y el mínimo es de seis puntos. El [temario publicado el 15 de junio de 2026](https://www.puebla.gob.mx/index.php/noticias/item/24038-presenta-gobierno-estatal-guia-de-estudio-para-obtencion-de-licencias-de-conducir) remite a la [ley](https://ojp.puebla.gob.mx/legislacion-del-estado/item/6177-ley-de-movilidad-y-seguridad-vial-del-estado-de-puebla) y su [reglamento](https://ojp.puebla.gob.mx/legislacion-del-estado/item/8019-reglamento-de-la-ley-de-movilidad-y-seguridad-vial-del-estado-de-puebla). La plantilla de cuatro opciones no reproduce ese formato.
- **Estado de México.** La [guía estatal](https://smovilidad.edomex.gob.mx/sites/smovilidad.edomex.gob.mx/files/files/guia_para_examen.pdf) contiene preguntas y respuestas. Excluir esos reactivos y sus paráfrasis. No usar sus importes en salarios mínimos como referencia vigente.
