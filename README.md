# MEDYNA — sitio oficial

Código fuente de [xmedyna.com](https://xmedyna.com), la presencia pública principal de MEDYNA.

## Ecosistema público

- **Arcanya** — plataforma multimodelo de inteligencia artificial.
- **MORZ** — inteligencia geoespacial y análisis de fuentes abiertas.
- **EIDRA** — neurocognición, psicología, sonido y biosignales.
- **AZTRA** — investigación y orientación estratégica.
- **state** — documentación y contraste de decisiones.

## Desarrollo

Requiere Node.js `>=22.13.0`.

```bash
npm install
npm run dev
npm run build
npm test
```

La aplicación utiliza Vinext sobre Cloudflare Workers. Las rutas públicas viven en `app/`, la lógica compartida en `lib/` y las pruebas en `tests/`.

## Publicación

El dominio de producción es `https://xmedyna.com`. Antes de publicar, verifica el build, las pruebas, el sitemap y que las rutas administrativas y de API permanezcan fuera de indexación.
