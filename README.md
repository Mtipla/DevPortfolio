# DevPortfolio

DevPortfolio es el portafolio personal de Diego Plaza. Reúne su experiencia laboral, formación y proyectos de desarrollo de software y análisis de datos. Quienes visitan el sitio pueden explorar proyectos por tecnología, consultar el código en GitHub y descargar el currículum en PDF.

Puedes acceder a la versión publicada de DevPortfolio en:

[Visitar portafolio](https://dev-portfolio-lovat-mu.vercel.app/)

## Características y funcionalidades

| Página | Funcionalidades |
| --- | --- |
| Inicio (`/`) | Presentación, tecnologías, descarga del CV y enlaces a GitHub, LinkedIn y correo electrónico. |
| Sobre mí (`/about`) | Perfil profesional, competencias, formación académica, conocimientos técnicos y certificaciones. |
| Proyectos (`/projects`) | Catálogo con filtros por tecnología, enlaces a repositorios y datos de la API de GitHub. |
| Currículum (`/resume`) | Experiencia laboral, formación, habilidades técnicas y descarga del CV. |

El diseño se adapta a móviles y escritorio. El selector de tema permite alternar entre modo claro y oscuro y guarda la preferencia en el navegador.

## Stack tecnológico

| Área | Tecnologías |
| --- | --- |
| Interfaz | React 19 y TypeScript |
| Estilos | Tailwind CSS 4 |
| Navegación | React Router 7 |
| Consultas y caché | TanStack Query 5 y API REST de GitHub |
| Estado del tema | Zustand 5 |
| Validación de respuestas | Zod 4 |
| Desarrollo y compilación | Vite 8 y React Compiler |
| Análisis de código y formato | Oxlint y Prettier |

## Arquitectura del proyecto

DevPortfolio es una aplicación de una sola página (SPA). El navegador consulta directamente la API pública de GitHub. Para ejecutar el proyecto no se necesita un servidor de aplicación propio, una base de datos ni un token de GitHub.

```text
├── public/                 # Currículum en PDF y recursos estáticos
├── src/
│   ├── components/
│   │   ├── Layouts/        # Encabezado, pie y estructura compartida
│   │   ├── icons/          # Iconos SVG
│   │   └── ui/             # Tarjetas, filtros, etiquetas y títulos
│   ├── data/               # Proyectos locales, configuración de GitHub y perfil
│   ├── pages/              # Home, About, Projects y Resume
│   ├── routes/             # Rutas de la aplicación
│   ├── services/           # Consultas a GitHub
│   ├── stores/             # Estado global y persistencia del tema
│   ├── types/              # Tipos de TypeScript para GitHub
│   ├── utils/              # Validación, transformación y combinación de datos
│   ├── index.css           # Estilos globales y temas
│   └── main.tsx            # Inicio de React, TanStack Query y el enrutador
├── index.html              # Documento HTML de entrada
├── package.json            # Dependencias y scripts
└── vite.config.ts          # Configuración de Vite
```

### Cómo se construye el catálogo de proyectos

1. [Projects.tsx](src/pages/Projects.tsx) solicita los repositorios del usuario configurado en [githubConfig.ts](src/data/githubConfig.ts). TanStack Query considera los datos actualizados durante cinco minutos.
2. [github.services.ts](src/services/github.services.ts) consulta GitHub y valida la respuesta con Zod. La página selecciona los repositorios incluidos en `visibleRepositories` y los convierte al formato de las tarjetas.
3. [mergeProjects.ts](src/utils/mergeProjects.ts) combina los resultados con [projects.ts](src/data/projects.ts). Cuando `repositoryName` coincide con el nombre del repositorio, se usan el título, la descripción, las tecnologías y la etiqueta definidos localmente.
4. La página genera los filtros a partir de las tecnologías del catálogo. Si falla la consulta a GitHub, muestra un aviso y conserva los proyectos locales disponibles.

## Instalación y ejecución

Necesitas Git, Node.js y npm. Se recomienda Node.js 24. La versión de Vite del proyecto admite también Node.js 20 desde la versión 20.19.0 y Node.js 22.12.0 o superior.

### 1. Clonar el repositorio

```bash
git clone https://github.com/Mtipla/DevPortfolio.git
cd DevPortfolio
```

### 2. Instalar las dependencias

```bash
npm ci
```

Este comando instala las versiones registradas en `package-lock.json`. No hace falta crear un archivo `.env`.

### 3. Iniciar el servidor de desarrollo

```bash
npm run dev
```

Abre la dirección que muestra Vite en la terminal, normalmente [http://localhost:5173](http://localhost:5173). Para detener el servidor, pulsa `Ctrl+C`.

### 4. Comprobar y previsualizar la versión de producción

| Comando | Función |
| --- | --- |
| `npm run lint` | Analiza el código con Oxlint. |
| `npm run build` | Comprueba los tipos con TypeScript y genera la aplicación en `dist/`. |
| `npm run preview` | Sirve localmente el contenido de `dist/` después de ejecutar `npm run build`. |
