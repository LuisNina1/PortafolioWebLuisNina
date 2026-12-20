# SPEC 01 — MVP del portafolio web Full Stack

> **Estado:** Aprobado
> **Depende de:** —
> **Fecha:** 2026-12-20
> **Objetivo:** Construir un portafolio Full Stack con una home por secciones y páginas de detalle de proyecto, en Vite + React + TypeScript, con el contenido en archivos de datos locales.

## Por qué existe esta spec

El repositorio está vacío. Esta spec define la base técnica y el primer sitio publicable. Todo lo demás (blog, inglés, formulario) se apoya en ella y va en specs posteriores.

El usuario todavía no tiene contenido real. Por eso el sitio se construye con datos de ejemplo marcados, que se reemplazan editando solo `src/data/`.

## Alcance

**Dentro:**

- Proyecto Vite + React 19 + TypeScript (modo estricto).
- Tailwind CSS como sistema de estilos.
- React Router con tres rutas: `/`, `/proyectos/:slug` y `*` (404).
- Home con seis secciones en este orden: Hero, Sobre mí, Proyectos destacados, Stack, Experiencia, Contacto.
- Página de caso de estudio por proyecto en `/proyectos/:slug`.
- Contenido en archivos TypeScript tipados en `src/data/`, con datos de ejemplo marcados con `[PLACEHOLDER]`.
- Contacto solo con enlaces: `mailto:`, LinkedIn, GitHub y descarga del CV en PDF.
- Dirección visual definida con la skill `design-taste-frontend` (un solo tema).
- Textos del sitio redactados con la skill `taste-copywriting`, en español.
- Animaciones sutiles con CSS que se desactivan con `prefers-reduced-motion`.
- SEO básico: `<title>` y `<meta name="description">` por ruta, Open Graph, favicon.
- oxlint + Prettier configurados con scripts `lint` y `format`.
- Vitest + Testing Library con tests de datos y de rutas.
- `vercel.json` con rewrite para que las rutas de la SPA funcionen al recargar.

**Fuera de alcance (para futuras specs):**

- Blog o artículos.
- Versión en inglés o selector de idioma.
- Formulario de contacto, con servicio externo o backend propio.
- CMS headless.
- Proyectos traídos en vivo desde la API de GitHub.
- Animaciones ricas (Framer Motion, transiciones entre rutas, efectos al hacer scroll con JS).
- Toggle de tema claro/oscuro.
- Auditoría formal de accesibilidad (WCAG AA verificada con herramientas).
- Analytics.
- SSR o prerender para SEO.
- Conectar el dominio y el proyecto en Vercel (se hace manualmente fuera del código).

## Modelo de datos

Los tipos viven en `src/types/content.ts`. Los datos viven en `src/data/`, un archivo por entidad.

```ts
// src/types/content.ts
export interface SocialLinks {
  email: string;       // sin "mailto:", se añade en el componente
  github: string;      // URL completa
  linkedin: string;    // URL completa
}

export interface Profile {
  name: string;
  role: string;        // p. ej. "Desarrollador Full Stack"
  tagline: string;     // una frase para el Hero
  bio: string[];       // párrafos de "Sobre mí"
  avatar: string;      // ruta en /public, p. ej. "/images/avatar.jpg"
  location: string;
  links: SocialLinks;
  cvUrl: string;       // ruta en /public, p. ej. "/cv.pdf"
}

export interface Project {
  slug: string;        // kebab-case, único, usado en /proyectos/:slug
  title: string;
  summary: string;     // una frase para la tarjeta
  description: string[]; // párrafos del caso de estudio
  role: string;        // qué hizo el usuario en el proyecto
  year: number;
  stack: string[];
  highlights: string[]; // logros o decisiones técnicas
  image: string;       // ruta en /public/images/projects/
  repoUrl?: string;
  demoUrl?: string;
  featured: boolean;   // true → aparece en la home
}

export interface SkillGroup {
  category: 'Frontend' | 'Backend' | 'Bases de datos' | 'DevOps y herramientas';
  items: string[];
}

export interface ExperienceItem {
  company: string;
  role: string;
  start: string;       // "YYYY-MM"
  end: string | null;  // null → "Actualidad"
  description: string;
  tech: string[];
}
```

Archivos de datos:

- `src/data/profile.ts` → `export const profile: Profile`
- `src/data/projects.ts` → `export const projects: Project[]` (mínimo 3 de ejemplo, al menos 3 con `featured: true`)
- `src/data/skills.ts` → `export const skillGroups: SkillGroup[]`
- `src/data/experience.ts` → `export const experience: ExperienceItem[]` (orden: más reciente primero)

Convenciones:

- Todo texto de ejemplo empieza con `[PLACEHOLDER]` para que sea visible si se publica por error.
- Las imágenes de ejemplo son archivos locales en `public/images/`, sin servicios externos.
- Ningún componente escribe contenido a mano: todo texto de contenido sale de `src/data/`. Los textos de interfaz (títulos de sección, botones) viven en los componentes.

## Plan de implementación

1. **Scaffold.** Crear el proyecto con `npm create vite@latest . -- --template react-ts`. Borrar el contenido de demo. Verificación: `npm run dev` muestra una página vacía sin errores en consola.
2. **Tailwind.** Instalar y configurar Tailwind CSS con su plugin de Vite. Importarlo en `src/index.css`. Verificación: una clase de Tailwind cambia el estilo en el navegador.
3. **oxlint + Prettier.** Mantener el oxlint que trae la plantilla de Vite (ignorando `.claude` y `dist`) y añadir Prettier. Scripts `lint` y `format` en `package.json`. Verificación: `npm run lint` pasa sin errores.
4. **Vitest.** Instalar Vitest, `@testing-library/react`, `@testing-library/jest-dom` y `jsdom`. Script `test`. Un test trivial pasa. Verificación: `npm test` en verde.
5. **Tipos y datos.** Crear `src/types/content.ts` y los cuatro archivos de `src/data/` con datos `[PLACEHOLDER]`. Añadir imágenes y `cv.pdf` de ejemplo en `public/`. Test `src/data/data.test.ts`: slugs únicos y en kebab-case, al menos un proyecto `featured`, fechas `YYYY-MM` válidas.
6. **Router y layout.** Instalar `react-router-dom`. Crear `src/App.tsx` con las rutas `/`, `/proyectos/:slug` y `*`. Crear `src/components/Layout.tsx` con `Header` (nombre + enlaces a secciones de la home) y `Footer`. Crear `src/pages/HomePage.tsx`, `src/pages/ProjectPage.tsx` y `src/pages/NotFoundPage.tsx` como esqueletos. Verificación: las tres rutas se ven en el navegador.
7. **Dirección visual.** Ejecutar `design-taste-frontend` con el tipo `portfolio`. Trasladar la propuesta a tokens de Tailwind (colores, tipografías, espaciado) en `src/index.css`. Añadir las fuentes en local con su licencia. Verificación: el layout usa los tokens nuevos.
8. **Hero y Sobre mí.** Crear `src/components/sections/Hero.tsx` y `About.tsx` leyendo de `profile`. El Hero muestra nombre, rol, tagline y dos acciones: ver proyectos y contactar.
9. **Proyectos destacados.** Crear `src/components/sections/Projects.tsx` y `src/components/ProjectCard.tsx`. Muestra solo los proyectos con `featured: true`. Cada tarjeta enlaza a `/proyectos/:slug`.
10. **Stack.** Crear `src/components/sections/Skills.tsx` agrupado por `category`.
11. **Experiencia.** Crear `src/components/sections/Experience.tsx` como línea de tiempo. `end: null` se muestra como "Actualidad". Las fechas se muestran en español (p. ej. "mar. 2024").
12. **Contacto.** Crear `src/components/sections/Contact.tsx` con enlaces a email, GitHub, LinkedIn y descarga del CV (`download`). Los enlaces externos abren en pestaña nueva con `rel="noopener noreferrer"`.
13. **Navegación por anclas.** Cada sección tiene un `id` (`inicio`, `sobre-mi`, `proyectos`, `stack`, `experiencia`, `contacto`). Los enlaces del Header funcionan desde cualquier ruta (vuelven a `/` y bajan a la sección).
14. **Página de proyecto.** Completar `ProjectPage.tsx`: busca el proyecto por `slug`. Si no existe, renderiza `NotFoundPage`. Muestra imagen, rol, año, stack, descripción, highlights y enlaces a repo/demo si existen. Test: un slug válido muestra el título; un slug inválido muestra la 404.
15. **Textos de interfaz.** Revisar todos los textos de interfaz (títulos de sección, botones, 404) con `taste-copywriting`.
16. **SEO.** Crear el hook `src/hooks/useDocumentMeta.ts` que fija `title` y `description` por ruta. Home: `"<nombre> — <rol>"`. Proyecto: `"<título> — <nombre>"`. 404: `"Página no encontrada — <nombre>"`. Añadir Open Graph estático, imagen OG y favicon en `index.html` y `public/`.
17. **Animaciones.** Añadir transiciones CSS sutiles (hover de tarjetas y enlaces, aparición inicial del Hero). Envolver todas en `@media (prefers-reduced-motion: no-preference)`.
18. **Vercel.** Crear `vercel.json` con un rewrite de todas las rutas a `/index.html`. Verificación local: `npm run build && npm run preview` y recargar `/proyectos/<slug>` funciona.

## Criterios de aceptación

- [ ] `npm run build` termina sin errores ni warnings de TypeScript.
- [ ] `npm run lint` termina sin errores.
- [ ] `npm test` pasa todos los tests.
- [ ] La home muestra las seis secciones en el orden: Hero, Sobre mí, Proyectos, Stack, Experiencia, Contacto.
- [ ] Cada enlace del Header lleva a su sección, tanto desde `/` como desde `/proyectos/:slug`.
- [ ] La sección de proyectos muestra solo los proyectos con `featured: true`.
- [ ] Hacer clic en una tarjeta abre `/proyectos/<slug>` con los datos de ese proyecto.
- [ ] `/proyectos/slug-inexistente` muestra la página 404.
- [ ] Una ruta cualquiera no definida (p. ej. `/abc`) muestra la página 404.
- [ ] Recargar el navegador en `/proyectos/<slug>` con `npm run preview` carga la página, no un error.
- [ ] Cada ruta tiene un `<title>` distinto según el patrón del paso 16.
- [ ] `index.html` contiene `og:title`, `og:description`, `og:image` y un favicon.
- [ ] El enlace del CV descarga `cv.pdf`.
- [ ] Los enlaces externos abren en pestaña nueva con `rel="noopener noreferrer"`.
- [ ] Con `prefers-reduced-motion: reduce` activado en DevTools, no hay ninguna transición ni animación.
- [ ] Cambiar el `title` de un proyecto en `src/data/projects.ts` cambia la tarjeta de la home y su página de detalle, sin tocar componentes.
- [ ] Buscar `[PLACEHOLDER]` en `src/data/` devuelve resultados (datos de ejemplo marcados).
- [ ] Ningún componente de `src/components/` ni `src/pages/` contiene `[PLACEHOLDER]`.
- [ ] La home se ve sin scroll horizontal a 375 px y a 1440 px de ancho.

## Decisiones

- **Sí:** Vite + React + TypeScript. Elección del usuario; muestra el stack React que usa como Full Stack.
- **No:** Astro o Next.js. Se consideraron; el usuario prefirió una SPA en React.
- **Sí:** React 19 en lugar de React 18. Es la versión que instala hoy la plantilla de Vite; no cambia nada de lo que pide esta spec. (Decidido al implementar el paso 1.)
- **Sí:** React Router con `/`, `/proyectos/:slug` y 404. Permite casos de estudio enlazables sin multiplicar páginas.
- **No:** rutas separadas para `/sobre-mi` o `/proyectos`. Más páginas que mantener sin valor en el MVP.
- **Sí:** Tailwind CSS. Rápido, con tokens centralizados.
- **Sí:** datos en archivos TS tipados. Sin backend, el tipado evita errores al editar contenido.
- **No:** API de GitHub o CMS. Dependen de red y añaden complejidad para un MVP.
- **Sí:** contacto solo con enlaces. Sin backend ni spam.
- **No:** formulario de contacto. Merece su propia spec.
- **Sí:** un solo tema decidido por `design-taste-frontend`. Menos trabajo y una dirección visual coherente.
- **No:** toggle claro/oscuro. Va en otra spec si se necesita.
- **Sí:** animaciones solo con CSS y respetando `prefers-reduced-motion`. Ligeras y sin dependencias.
- **No:** Framer Motion. Peso extra para un MVP.
- **Sí:** solo español. El inglés va en una spec de i18n.
- **Sí:** placeholders marcados con `[PLACEHOLDER]`. El usuario no tiene contenido todavía y el prefijo los hace visibles.
- **Sí:** linter + Prettier + Vitest desde el inicio. Más barato que añadirlos después.
- **Sí:** oxlint en lugar de ESLint, y TypeScript 7. La plantilla de Vite trae TypeScript 7 y oxlint; `typescript-eslint` todavía no soporta TypeScript 7. No se usa `eslint-config-prettier`: oxlint no activa reglas de estilo. (Decidido al implementar el paso 3.)
- **No:** auditoría de accesibilidad formal. Se usa HTML semántico, pero la verificación AA va en otra spec.
- **Sí:** Vercel como destino. Despliegue automático desde GitHub; solo requiere `vercel.json` en el código.

## Riesgos

| Riesgo | Mitigación |
| --- | --- |
| Recargar `/proyectos/:slug` en Vercel da 404 | `vercel.json` con rewrite a `/index.html` (paso 18) y criterio de aceptación que lo prueba con `npm run preview`. |
| Publicar el sitio con datos de ejemplo | Prefijo `[PLACEHOLDER]` visible en pantalla. Antes de publicar, la búsqueda de `[PLACEHOLDER]` en `src/data/` debe estar vacía. |
| SEO limitado por ser SPA sin prerender | Aceptado en el MVP: meta tags estáticos en `index.html` para redes sociales. SSR o prerender irían en otra spec. |
| La dirección visual de la skill choca con React/Tailwind | Se traduce la propuesta a tokens de Tailwind en el paso 7; no se copian plantillas HTML tal cual. |

## Lo que **no** está en esta spec

- Blog.
- Inglés o selector de idioma.
- Formulario de contacto o backend.
- CMS o API de GitHub.
- Framer Motion y animaciones al hacer scroll.
- Toggle claro/oscuro.
- Auditoría formal de accesibilidad.
- Analytics.
- SSR o prerender.
- Configuración del proyecto y dominio en Vercel.

Cada uno de estos, si llega, va en su propia spec.
