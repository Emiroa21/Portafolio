# Portafolio · Emiro Andrés Avila Piñeiro

Landing page personal bilingüe (español / inglés) construida con [Astro](https://astro.build).
Diseño: **Propuesta A · Blueprint nocturno**.

## Requisitos

- Node.js 20 o superior

## Comandos

| Comando | Acción |
| --- | --- |
| `npm install` | Instala las dependencias |
| `npm run dev` | Servidor local en `http://localhost:4321` |
| `npm run build` | Revisa tipos y genera el sitio estático en `dist/` |
| `npm run preview` | Sirve la versión compilada |
| `node scripts/og-image.mjs` | Regenera la imagen para redes (`public/og.png`) |

## Configuración (`.env`)

Copia `.env.example` a `.env` y completa:

- `SITE_URL`: dominio final (para canonical, hreflang, Open Graph y sitemap).
- `PUBLIC_WEB3FORMS_KEY`: clave de [Web3Forms](https://web3forms.com) para que el formulario de contacto envíe los mensajes a tu correo. Sin ella, el formulario valida pero muestra un aviso con tu correo como alternativa.
- `BASE_PATH`: solo si publicas en GitHub Pages dentro de un repositorio de proyecto (`/Portafolio`).

En Vercel o Netlify, agrega esas mismas variables en el panel del proyecto.

## Estructura

```
src/
  i18n/          es.ts y en.ts: todos los textos del sitio (editar aquí)
  data/site.ts   correo, redes y WhatsApp
  components/    una sección por archivo
  layouts/       <head> con SEO, Open Graph, hreflang y JSON-LD
  scripts/       interacciones (menú, pestañas, contadores, 3D, formulario)
  styles/        estilos y animaciones
public/cv/       CV en PDF que se descarga desde el sitio
```

## Idiomas

- Español en `/` (predeterminado) e inglés en `/en/`.
- El idioma elegido se guarda en el navegador y se respeta al volver.
- Cada idioma tiene su propio título, descripción, `lang`, canonical y Open Graph.

## Pendientes de confirmar

- Objetivos profesionales y motivaciones (sección Sobre mí).
- Nivel de inglés.
- Certificaciones o cursos adicionales.
- Versión del CV en inglés (por ahora la versión EN descarga el CV en español).
