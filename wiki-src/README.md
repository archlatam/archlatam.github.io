# Wiki de ArchLatam

Fuente de la wiki (Astro + Starlight). Se publica en `https://archlatam.github.io/wiki/` con el workflow `.github/workflows/pages.yml`.

## Idiomas

| Idioma | Carpeta | URL |
| --- | --- | --- |
| Español (fuente principal) | `src/content/docs/` | `/wiki/` |
| English | `src/content/docs/en/` | `/wiki/en/` |
| Português (BR) | `src/content/docs/pt-br/` | `/wiki/pt-br/` |

## Probar en local (Node 22 o más)

```bash
cd wiki-src
npm install
npm run dev     # http://localhost:4321/wiki/
```

## Agregar o editar una página

1. Crea o edita el `.md` en `src/content/docs/` (y su traducción en `en/` y `pt-br/` con el mismo nombre).
2. Cada página empieza con `title` y `description` entre `---`.
3. Si es una página nueva, agrégala en `sidebar` dentro de `astro.config.mjs`.
4. Los enlaces internos llevan el prefijo del idioma: `/wiki/...`, `/wiki/en/...`, `/wiki/pt-br/...`.

El estilo (colores y tipografías del sitio) está en `src/styles/archlatam.css`.
