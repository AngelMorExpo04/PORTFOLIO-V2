# Ángel Moreno Expósito — Portfolio v2.0

![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=black)
![Vite](https://img.shields.io/badge/Vite-6-646CFF?logo=vite&logoColor=white)
![Three.js](https://img.shields.io/badge/Three.js-WebGL%20%2F%20GLSL-000000?logo=threedotjs&logoColor=white)
![License](https://img.shields.io/badge/Status-Production%20Ready-22C55E)

Portfolio personal interactivo de **Ángel Moreno Expósito** — Estudiante de 4.º de Ingeniería Informática (Universidad de Granada · ETSIIT), especializado en **Ingeniería del Dato, Cloud/SRE, Inteligencia Artificial y Desarrollo Full-Stack**.

Diseñado con un enfoque minimalista y de alto rendimiento que combina un marco arquitectónico con **shaders WebGL/GLSL en tiempo real**, un **índice tipográfico cinético en perspectiva 3D**, vistas rápidas en cuadrícula Bento, carruseles interactivos de arquitectura/capturas y soporte bilingüe (`ES` / `EN`) con modo oscuro y claro.

---

## Características principales

- **Motor WebGL / GLSL personalizado (`ShaderCanvas.jsx`):** 3 shaders generativos en tiempo real (*Silk Fluid*, *Topographic Isolines* y *pgvector Lattice*) reactivos al movimiento del ratón, al scroll y al acento cromático de cada proyecto.
- **Doble vista de proyectos (`ProjectsSection.jsx`):**
  - **3D Stage:** lista tipográfica en perspectiva 3D con inclinación dinámica según la velocidad del scroll y previsualización interactiva en vivo.
  - **Bento Grid:** cuadrícula de escaneo rápido con filtros por categoría y buscador instantáneo por nombre o tecnología.
- **20 Proyectos documentados con carrusel interactivo (`ProjectModal.jsx`):** cada ficha incluye imágenes/logotipos oficiales, diagrama interactivo de topología de arquitectura, inspector de código/stack, métricas clave y enlaces a GitHub o certificados.
- **Perfil, UGR, Stack & 12 Certificaciones verificables (`ProfileSections.jsx`):** acceso directo al CV en PDF, descripción del TFG en Realidad Virtual (VR), 5 pilares tecnológicos y enlaces directos a credenciales oficiales (Databricks, Anthropic, LangChain, Microsoft, AWS, Google Cloud, Deloitte, Commonwealth Bank, Johnson & Johnson, Skyscanner, Trinity C1).
- **Laboratorio Visual & Cursor interactivo:** playground WebGL con geometría 3D en Three.js (*Torus Knot* / *Icosahedron*) y cursor personalizado con círculo guía y punto central con inercia (`CustomCursor.jsx`).

---

## Estructura del proyecto

```text
PORTFOLIO-V2/
├── index.html                   # Punto de entrada y fuentes tipográficas
├── package.json                 # Dependencias y scripts de Vite
├── vite.config.js               # Configuración de compilación y code-splitting
├── public/
│   ├── favicon.svg              # Monograma geométrico
│   ├── cv/
│   │   └── CV_Angel_Moreno_Exposito_ES.pdf
│   └── assets/
│       ├── profile/             # Logotipos de UGR y entidades certificadoras
│       └── projects/            # Logotipos y capturas de los proyectos
└── src/
    ├── main.jsx                 # Inicialización de React
    ├── App.jsx                  # Marco arquitectónico, navegación y estado global
    ├── data/
    │   └── portfolioData.js     # Perfil, habilidades, certificaciones y 20 proyectos (ES/EN)
    ├── components/
    │   ├── ShaderCanvas.jsx     # Motor WebGL / GLSL (3 modos interactivos)
    │   ├── CustomCursor.jsx     # Cursor circular con punto central con inercia
    │   ├── ProjectsSection.jsx  # Escenario 3D + Bento Grid + filtros/búsqueda
    │   ├── ProjectModal.jsx     # Drawer de detalle con carrusel y navegación
    │   ├── ProjectVisualSlide.jsx # Renderizador de imágenes, topologías y código
    │   ├── ProfileSections.jsx  # Inicio, Perfil/CV, Stack/Certs, Lab y Contacto
    │   └── GlbViewer.jsx        # Escena 3D procedural interactiva en Three.js
    └── styles/
        └── main.css             # Sistema de diseño (Dark/Light, 3D y responsive)
```

---

## Ejecución en local

```bash
# 1. Clonar el repositorio
git clone https://github.com/AngelMorExpo04/PORTFOLIO-V2.git
cd PORTFOLIO-V2

# 2. Instalar dependencias
npm install

# 3. Iniciar servidor de desarrollo
npm run dev
```

La aplicación estará disponible en `http://localhost:5173`.

## Compilación a producción

```bash
npm run build
npm run preview
```

El directorio `dist/` generado es 100 % estático y está listo para desplegar directamente en **Vercel**, **Netlify** o **GitHub Pages**.

---

## Contacto

- **Email:** [angelmorexpo@gmail.com](mailto:angelmorexpo@gmail.com)
- **LinkedIn:** [linkedin.com/in/angel-moreno-exposito](https://www.linkedin.com/in/angel-moreno-exposito)
- **GitHub:** [github.com/AngelMorExpo04](https://github.com/AngelMorExpo04)
