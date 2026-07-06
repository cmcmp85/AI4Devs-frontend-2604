# Prompts iniciales — Interfaz "position" (vista Kanban de candidatos)

Secuencia de prompts pensada para usarse en Cursor, uno detrás de otro, revisando el resultado de cada paso antes de pasar al siguiente. Se apoyan en las buenas prácticas de frontend 2026 (TypeScript estricto, componentes pequeños, mobile-first, a11y WCAG 2.2 AA, KISS) y en los endpoints proporcionados por backend.

---

## Prompt 0 — Contexto y exploración del repo

```
Estamos en el repositorio AI4Devs-frontend. Antes de escribir código, quiero que
explores la carpeta /frontend y me hagas un resumen de:
- Framework y versión (React/Next/Vite), routing usado
- Cómo está implementada la página "positions" (listado de tarjetas con filtros)
- Dónde está el botón "Ver proceso" y qué ruta/handler dispara
- Convenciones existentes: estructura de carpetas, gestión de estado, cliente HTTP,
  librería de estilos/componentes, si ya hay TypeScript configurado

No modifiques nada todavía, solo dame el resumen y confirma en qué carpeta debería
crear la nueva vista "position".
```

---

## Prompt 1 — Tipos y contrato de datos

```
Crea los tipos TypeScript para esta feature, siguiendo el contrato de los endpoints
de backend (sin usar `any`):

- InterviewStep: { id: number, interviewFlowId: number, interviewTypeId: number,
  name: string, orderIndex: number }
- InterviewFlowResponse: { positionName: string, interviewFlow: { id, description,
  interviewSteps: InterviewStep[] } }
- Candidate: { fullName: string, currentInterviewStep: string, averageScore: number }
- UpdateCandidateStagePayload: { applicationId: string, currentInterviewStep: string }

Colócalos en la ubicación que uses habitualmente para tipos compartidos (por
ejemplo types/ o dentro de la propia feature) y explica dónde los has puesto.
```

---

## Prompt 2 — Capa de acceso a la API

```
Crea funciones de acceso a los siguientes endpoints, reutilizando el cliente HTTP
que ya exista en el proyecto (fetch/axios) y los tipos que acabamos de definir:

- getInterviewFlow(positionId: string): GET /positions/:id/interviewFlow
- getCandidates(positionId: string): GET /positions/:id/candidates
- updateCandidateStage(candidateId: string, newInterviewStepId: string): PUT /candidates/:id/stage

Incluye manejo de errores (respuesta no ok, red caída) devolviendo un resultado
tipado en vez de lanzar excepciones sin controlar. No inventes endpoints ni
parámetros que no estén en el enunciado.
```

---

## Prompt 3 — Ruta/página "position" (esqueleto)

```
Crea la página/ruta "position" que se navega al pulsar "Ver proceso" desde una
tarjeta de "positions", recibiendo el id de la posición por parámetro de ruta.

Requisitos de esta primera versión (solo esqueleto, sin Kanban todavía):
- Asume que la estructura global de la página (menú superior, footer) ya existe;
  esta página solo debe aportar el contenido interno.
- En la parte superior: una flecha para volver al listado de posiciones y, junto
  a ella, el título de la posición (positionName del endpoint interviewFlow).
- Estados de carga y error simples mientras se resuelven las llamadas a
  getInterviewFlow y getCandidates (en paralelo).
- Componente de responsabilidad única: si crece de ~150 líneas, divide en
  subcomponentes.

Enlaza el botón "Ver proceso" de la página "positions" existente con esta nueva ruta.
```

---

## Prompt 4 — Tablero Kanban: columnas por fase

```
Ahora construye el tablero Kanban dentro de la página "position":

- Debe mostrarse una columna por cada interviewStep del interviewFlow, ordenadas
  por orderIndex, con el nombre de la fase como cabecera de columna.
- Cada candidato se ubica en la columna cuyo nombre coincide con su
  currentInterviewStep.
- Crea un componente CandidateCard de responsabilidad única que muestre el
  nombre completo y la puntuación media (averageScore). Si averageScore es 0,
  decide una representación clara (p.ej. "Sin puntuación") en vez de mostrar "0"
  sin contexto, y dime qué criterio has aplicado.
- Crea un componente KanbanColumn que reciba la fase y sus candidatos.
- De momento sin drag & drop; el objetivo es validar el layout y los datos.
```

---

## Prompt 5 — Drag & drop entre columnas

```
Añade la funcionalidad de arrastrar y soltar para mover un candidato de una
columna a otra:

- Usa la librería de drag & drop que ya esté en las dependencias del proyecto;
  si no hay ninguna, propmódueme antes de instalar nada 1-2 opciones ligeras y
  mantenidas (por ejemplo @dnd-kit/core) y espera mi confirmación.
- Al soltar la tarjeta en una nueva columna, actualiza el estado local de forma
  optimista y llama a updateCandidateStage con el candidateId y el id de la fase
  destino.
- Si la llamada falla, revierte la tarjeta a su columna original y muestra un
  aviso no intrusivo (toast) del error.
- No apliques animaciones ni efectos adicionales que no pidamos: mantenlo simple
  (KISS), solo lo necesario para que el drag & drop se sienta fluido.
```

---

## Prompt 6 — Responsive / mobile-first

```
Revisa el tablero Kanban con enfoque mobile-first:

- En pantallas pequeñas, las columnas deben apilarse en vertical ocupando todo
  el ancho disponible, en vez de scroll horizontal.
- En pantallas medianas/grandes, las columnas se muestran en horizontal como un
  Kanban tradicional.
- Usa el sistema de estilos que ya usa el proyecto (Tailwind, CSS Modules, etc.)
  y, si es Tailwind, considera container queries si ya hay componentes que las
  usan en el proyecto.
- Verifica que el drag & drop siga siendo usable en touch (o indícame si la
  librería elegida requiere configuración adicional para móvil).
```

---

## Prompt 7 — Accesibilidad (WCAG 2.2 AA)

```
Audita los componentes que hemos creado (página position, columnas, tarjetas de
candidato, flecha de volver) contra WCAG 2.2 AA:

- Roles/landmarks semánticos antes que ARIA (usa <nav>, <main>, <button> nativos
  donde corresponda).
- La flecha de "volver" debe ser un elemento interactivo real (botón o enlace)
  con label accesible ("Volver al listado de posiciones"), no un icono suelto.
- Contraste mínimo 4.5:1 en textos de las tarjetas y cabeceras de columna.
- Navegación completa por teclado, incluido poder mover una tarjeta de fase sin
  ratón (aunque sea una alternativa simple tipo menú/atajo, ya que el drag & drop
  puro no es accesible por teclado).
- Genera un informe con severidad y propuesta de fix para cada hallazgo antes de
  aplicar cambios.
```

---

## Prompt 8 — Revisión de seguridad rápida

```
Revisa el código de esta feature con foco en seguridad:

- ¿Se sanea o escapa correctamente el nombre del candidato antes de renderizarlo
  (sin dangerouslySetInnerHTML)?
- ¿El positionId y candidateId que van en las URLs de los fetch vienen validados
  (no se interpolan valores no controlados sin comprobar)?
- ¿Hay algún dato sensible que no debería ir al cliente?

Explícame qué asumes sobre el usuario autenticado y qué validación queda del
lado servidor vs cliente.
```

---

## Prompt 9 — Refactor final y limpieza

```
Refactoriza la feature completa siguiendo:
- Responsabilidad única (extrae subcomponentes si algún archivo mezcla más de un
  concepto)
- Custom hooks para lógica repetida o testeable por separado (p.ej. un
  usePositionBoard que encapsule fetch de flow + candidatos + mutación de stage)
- Tipos TypeScript estrictos (ningún any)

Muéstrame el plan de refactor antes de aplicar los cambios y mantén el
comportamiento idéntico.
```

---

## Prompt 10 — Entrega

```
Prepárame la entrega:
1. Repasa que todos los cambios estén dentro de /frontend
2. Crea la rama frontend-[CMCMP]
3. Genera el commit con un mensaje descriptivo
4. Recuérdame hacer git push y abrir el pull request

No hagas push tú mismo, solo déjame los comandos listos para revisarlos y
ejecutarlos yo.
```

---

