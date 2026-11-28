// @ts-check
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';

// La wiki vive en https://archlatam.github.io/wiki/
export default defineConfig({
  site: 'https://archlatam.github.io',
  base: '/wiki',
  integrations: [
    starlight({
      title: 'ArchLatam Wiki',
      description: 'Documentación de Core Linux, la ISO basada en Arch de la comunidad ArchLatam.',
      logo: { src: './src/assets/logo.svg' },
      favicon: '/favicon.svg',
      social: [
        { icon: 'github', label: 'GitHub', href: 'https://github.com/archlatam' },
      ],
      editLink: {
        baseUrl: 'https://github.com/archlatam/archlatam.github.io/edit/main/wiki-src/',
      },
      // Español es el idioma raíz (/wiki/); inglés y portugués van en /wiki/en/ y /wiki/pt-br/
      defaultLocale: 'root',
      locales: {
        root: { label: 'Español', lang: 'es' },
        en: { label: 'English', lang: 'en' },
        'pt-br': { label: 'Português (BR)', lang: 'pt-BR' },
      },
      customCss: ['./src/styles/archlatam.css'],
      head: [
        { tag: 'link', attrs: { rel: 'preconnect', href: 'https://fonts.googleapis.com' } },
        { tag: 'link', attrs: { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossorigin: '' } },
        {
          tag: 'link',
          attrs: {
            rel: 'stylesheet',
            href: 'https://fonts.googleapis.com/css2?family=Chakra+Petch:wght@500;600;700&family=Instrument+Sans:wght@400;500;600&family=JetBrains+Mono:wght@400;500&display=swap',
          },
        },
        // Tema oscuro por defecto, como el sitio principal (la persona puede cambiarlo)
        {
          tag: 'script',
          content:
            "try{if(!localStorage.getItem('starlight-theme'))localStorage.setItem('starlight-theme','dark')}catch(e){}",
        },
      ],
      sidebar: [
        {
          label: 'Empezando',
          translations: { en: 'Getting started', 'pt-BR': 'Começando' },
          items: [{ slug: 'start' }, { slug: 'download' }],
        },
        {
          label: 'Virtualización',
          translations: { en: 'Virtualization', 'pt-BR': 'Virtualização' },
          items: [{ slug: 'virtualization' }],
        },
        {
          label: 'Bootloader',
          translations: { en: 'Bootloader', 'pt-BR': 'Gerenciador de boot' },
          items: [{ slug: 'bootloader' }],
        },
        {
          label: 'NVIDIA',
          translations: { en: 'NVIDIA', 'pt-BR': 'NVIDIA' },
          items: [{ slug: 'nvidia' }],
        },
        {
          label: 'Política',
          translations: { en: 'Policy', 'pt-BR': 'Política' },
          items: [{ slug: 'policy' }],
        },
        {
          label: 'Sitio principal',
          translations: { en: 'Main site', 'pt-BR': 'Site principal' },
          link: 'https://archlatam.github.io/',
          attrs: { target: '_blank' },
        },
      ],
    }),
  ],
});
