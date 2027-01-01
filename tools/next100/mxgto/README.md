# Guanajuato | Evaluación del banco de automovilista

[Fuentes y vigencia](sources.md) · [Fichas de trabajo](facts.py) · [Distribución de prueba](spec.json)

El examen tipo A consta de 30 preguntas de opción múltiple y se aprueba con 8.0. Los lineamientos prevén selección aleatoria en computadora y una excepción para aplicación manual. Las disposiciones técnicas vigentes desde el 21 de marzo de 2026 mantienen la remisión a esos lineamientos. Quien acredita un curso de una escuela reconocida puede estar exento. La autoridad no especifica aquí la duración, el número de opciones ni el peso de cada tema.

## Resultado de dos rondas independientes

De 175 fichas iniciales, se retiraron 63. Se revisaron 34 propuestas de reemplazo, de las que se conservaron 16. Se excluyeron obligaciones ajenas al automovilista, detalles administrativos, respuestas deducibles sin estudiar, descripciones que revelaban la señal y reglas duplicadas. También se descartó el supuesto de un vehículo autorizado para llevar una sola placa porque no se acreditó su aplicación a un auto ordinario tipo A.

Siete formas de 30 requerían al menos 30 fichas para preferencia y 30 para seguridad. Ambas áreas quedaron en 29. Se evaluó una segunda distribución con seis formas de 30 y 20 reactivos adicionales de entrenamiento. El mínimo numérico por área se cumple, pero se necesitarían 72 fichas con dos tareas distintas. La revisión identificó solo 19. La última columna es una estimación optimista, no un conteo de preguntas escritas.

| Área | Por forma | Entrenamiento adicional | Total propuesto | Fichas | Segundas tareas viables | Capacidad estimada |
|---|---:|---:|---:|---:|---:|---:|
| MOV | 7 | 5 | 47 | 29 | 4 | 33 |
| VIA | 7 | 6 | 48 | 30 | 3 | 33 |
| SEN | 9 | 6 | 60 | 40 | 3 | 43 |
| SEG | 7 | 3 | 45 | 29 | 9 | 38 |
| Total | 30 | 20 | 200 | 128 | 19 | 147 |

## Piloto autorizado

John autorizó una excepción exclusiva para mxgto de exactamente 120 preguntas distintas. Las 128 fichas revisadas permiten estimar hasta 147 tareas. Cuatro simulacros de 30 reproducen la extensión del examen sin reutilizar fichas. Cada uno incluye 7 preguntas MOV, 7 VIA, 9 SEN y 7 SEG. La distribución es editorial. La tabla anterior documenta la propuesta inicial de 200, descartada por falta de cobertura. Se mantienen las demás verificaciones.

## Fichas que permiten dos decisiones

| Ficha | Primera tarea | Segunda tarea |
|---|---|---|
| F027 | Condición del tránsito para pasar entre carriles | Finalidad permitida |
| F030 | Señales que activan la prioridad | Lado hacia el que conviene apartarse |
| F033 | Quién se detiene | Quién pasa primero |
| F406 | Tipo de auto que puede recibir placas | Quién puede conducirlo |
| F112 | Forma de cambiar varios carriles | Posición para dar vuelta |
| F116 | Posición al ser rebasado | Cambio de velocidad permitido |
| F119 | Luces para aproximarse al ferrocarril | Distancia para activarlas |
| F219 | Velocidad durante el centelleo temporal | Punto de alto sin línea |
| F225 | Alcance del alto parcial | Maniobra que se autoriza |
| F231 | Color de la luz del agente | Interpretación del movimiento |
| F302 | Color de los faros | Ajustes del haz |
| F316 | A quién aplica la retención | Ubicación del asiento |
| F322 | Señal para carga saliente de día | Identificación nocturna |
| F324 | Intervalo en condiciones favorables | Referencia para iniciar el conteo |
| F332 | Distancia de advertencia | Posición respecto al carril |
| F419 | Datos del conductor | Datos adicionales en auto prestado |
| F420 | Daños que permiten el convenio | Formalización del acuerdo |
| F424 | Cuándo se exhiben documentos | Constancia que acompaña la tarjeta y licencia |
| F427 | Ubicación ordinaria de la calcomanía | Ubicación si falta el cristal posterior |

No se contó dos veces una distancia por cambiar de vehículo. Invertir la pregunta sobre una señal y su significado tampoco aporta otra tarea.

Desde la raíz se pueden comprobar las fuentes y la distribución reducida.

```sh
python3 -I tools/check_sources.py --file tools/next100/mxgto/sources.md --new
python3 -I tools/fastbuild/check_facts.py tools/next100/mxgto
```
