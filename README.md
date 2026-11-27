https://amac-web-nine.vercel.app/index.html

https://www.figma.com/design/xSOqU5MU2m8olzajoEnkPI/AMAC-%E2%80%93-Prototipo-UI--OT2026-WEB-?node-id=0-1&t=aQOPJVbDVxt7ZXXa-1


## Integrantes

| Integrante | Qué hizo |
|---|---|
| _Miguel Osuna_ | Todo

## Páginas

| Archivo | Pantalla | Requerimientos |
|---|---|---|
| `index.html` | Listado de vacantes con buscador, filtros (horario, categoría, sueldo) y 6 tarjetas | RF-001, RF-002, RF-007 |
| `vacante.html` | Detalle de vacante con "Postularme" y "Llamar a la empresa" | RF-003, RF-004, RF-051 |
| `login.html` | Inicio de sesión | RF-008 |
| `registro-candidato.html` | Registro: datos personales, contacto, dirección, experiencia, contraseña y términos | RF-011, RF-012, RF-013 |
| `mis-solicitudes.html` | 4 solicitudes con estatus distintos y botón "Cancelar solicitud" | RF-005, RF-006 |
| `empresa-vacantes.html` | Panel de vacantes de la empresa (tarjetas) | RF-020, RF-021 |

**Extra:** `registro-empresa.html` (RF-015), `solicitudes-recibidas.html` (RF-022), `quienes-somos.html` (RF-031 a RF-034), `404.html`, **modo alto contraste** (botón en el pie) y **estado vacío** ("Solicitudes canceladas" en `mis-solicitudes.html`).

En todas las páginas: encabezado con navegación, pie de página y botón **Ayuda: llamar a AMAC** (RF-052).

Flujo de la demo: `index.html` → "Ver vacante" → `vacante.html` → "Postularme" → `mis-solicitudes.html#enviada` (aparece el aviso "¡Tu solicitud fue enviada!" usando solo CSS con `:target`).

## Estructura

```
amac-web/
├── index.html, vacante.html, login.html, registro-candidato.html,
│   mis-solicitudes.html, empresa-vacantes.html        ← obligatorias
├── registro-empresa.html, solicitudes-recibidas.html,
│   quienes-somos.html, 404.html                       ← extra
├── css/
│   ├── variables.css   ← colores, fuentes, espaciados (de Figma)
│   ├── base.css        ← reset, body, tipografía, enlaces, foco
│   ├── layout.css      ← encabezado, pie, contenedor, grids
│   └── componentes.css ← botones, tarjetas, formularios, etiquetas de estatus
├── js/contraste.js     ← solo para el modo alto contraste (opcional)
├── img/                ← logo, íconos SVG y capturas
└── README.md
```

## Paleta de colores (variables CSS)

| Variable | Valor | Uso |
|---|---|---|
| `--color-primario` | `#1f4e79` | Botones principales, enlaces, íconos |
| `--color-primario-oscuro` | `#163a5c` | Hover y pie de página |
| `--color-primario-suave` | `#e6eef6` | Fondos de etiquetas y avisos |
| `--color-texto` | `#1a1a1a` | Texto principal |
| `--color-texto-secundario` | `#3d4451` | Texto de apoyo |
| `--color-fondo` | `#f5f7fa` | Fondo de página |
| `--color-superficie` | `#ffffff` | Tarjetas y campos |
| `--color-borde-campo` | `#5b6472` | Borde de campos (contraste ≥ 3:1) |
| `--color-exito` | `#1e7b3a` | Estatus "Aceptada" / "Publicada" |
| `--color-aviso` | `#7a4f00` | Estatus "En revisión" / "Pausada" |
| `--color-error` | `#b42318` | Errores, "No seleccionada", cancelar |
| `--color-ayuda` | `#b83c08` | Botón de ayuda / llamar (RF-052) |
| `--color-foco` | `#ffbf47` | Anillo de foco visible |

Todos los textos cumplen contraste **≥ 4.5:1** (blanco sobre `#1f4e79` = 8.6:1; blanco sobre `#b83c08` = 5.7:1).

## Tipografía

- **Atkinson Hyperlegible** (Google Fonts), diseñada para personas con baja visión. Respaldo: `system-ui`.
- Tamaños en `rem` para que escalen con el navegador: texto base `1.125rem` (18 px), h3 `1.375rem`, h2 `1.625rem`, h1 `2rem` en celular y `2.5rem` en escritorio, botones `1.25rem`.

**Cambios respecto a Figma (justificados):**
- En Figma usamos Inter. En código cambiamos a **Atkinson Hyperlegible** porque la recomienda la guía para baja visión.
- En escritorio el botón de ayuda dice **"Ayuda: llamar a AMAC"** en vez de "¿Necesitas ayuda? Llámanos". Así el encabezado cabe en una sola fila sin cortar la navegación.
- El listado se queda en **2 columnas** en escritorio, como en Figma, porque con 3 columnas las tarjetas quedaban muy apretadas con texto de 18 px.

## Componentes reutilizables (→ React en la Entrega 3)

| Clase CSS | Componente React |
|---|---|
| `.encabezado` + `.nav-principal` | `<Encabezado />` |
| `.pie` | `<Pie />` |
| `.boton` (`--primario`, `--secundario`, `--peligro`, `--ayuda`, `--bloque`) | `<Boton variante="..." />` |
| `.boton--ayuda` | `<BotonAyuda />` |
| `.tarjeta` | `<Tarjeta />` |
| `.tarjeta-vacante` | `<TarjetaVacante />` |
| `.datos` (lista con íconos) | `<DatosConIcono />` |
| `.etiqueta-estatus` (`--enviada`, `--revision`, `--aceptada`, `--rechazada`, `--publicada`, `--pausada`) | `<EtiquetaEstatus estatus="..." />` |
| `.campo-formulario` | `<CampoFormulario />` |
| `.grupo-campos` (fieldset) | `<GrupoCampos />` |
| `.grupo-opciones` + `.opcion` | `<GrupoOpciones />` |
| `.buscador` | `<Buscador />` |
| `.solicitud` | `<TarjetaSolicitud />` |
| `.estadistica` | `<Estadistica />` |
| `.aviso` (`--info`, `--exito`, `--error`) | `<Aviso />` |
| `.estado-vacio` | `<EstadoVacio />` |
| `.enlace-volver` | `<EnlaceVolver />` |

## Accesibilidad (RNF-002, RF-050)

- `<html lang="es">`, `meta viewport`, un solo `<h1>` por página y títulos en orden.
- Enlace **"Saltar al contenido"** y **foco visible** con doble anillo (negro + amarillo).
- Cada `input` tiene su `<label for>` visible, con texto de ejemplo debajo cuando ayuda. Usamos el `type` correcto (`email`, `tel`, `password`, `date`) y `autocomplete`.
- Campos relacionados agrupados con `<fieldset>` y `<legend>`.
- Botones y campos de **56 px** de alto (mínimo 44 × 44 px).
- Íconos decorativos con `alt=""`. Los estatus usan color, texto y punto, así que no dependen solo del color.
- Sin scroll horizontal en 320, 768, 1024 y 1440 px, ni con zoom al 200 %.
- Modo alto contraste, que también se activa solo con `prefers-contrast: more`.

## Capturas

| Celular (320 px) | Escritorio (1440 px) |
|---|---|
| ![Listado de vacantes en celular](img/capturas/index-celular.png) | ![Listado de vacantes en escritorio](img/capturas/index-escritorio.png) |

**Lighthouse – Accessibility:** _pegar captura aquí_ (`img/capturas/lighthouse.png`).

## Cómo verlo en tu computadora

Abre `index.html` en el navegador, o usa la extensión *Live Server* de VS Code.

## Publicar en Vercel

1. vercel.com → *Sign Up* → *Continue with GitHub*.
2. *Add New… → Project* → elegir `amac-web` → *Import*.
3. *Framework Preset*: **Other** → *Deploy*.
4. Cada `git push` a `main` vuelve a publicar el sitio.
