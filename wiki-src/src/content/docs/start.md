---
title: "Bienvenido a la wiki de ArchLatam"
description: "Todo lo necesario para descargar, instalar y usar Core Linux."
---

## ¿Qué es Core Linux?

Core es una ISO basada en Arch Linux preparada por la comunidad ArchLatam: instalador gráfico Calamares, escritorio KDE Plasma o GNOME, gestor de arranque GRUB o Limine, snapshots y detección automática de tarjetas NVIDIA.

![Escritorio de Core Linux con KDE Plasma](/media/desktop-fitz-roy.png)

Versión actual: **Core 2.2 «Fitz Roy»**.

## El camino más corto

1. [Descarga la ISO](/wiki/download/) y verifica el checksum.
2. Grábala en un USB o [pruébala en una máquina virtual](/wiki/virtualization/).
3. Arranca en modo live y abre el instalador.
4. Lee la [política de la comunidad](/wiki/policy/) antes de pedir ayuda.

## Si la instalación falla

Si el instalador se detiene con un error, en el **Escritorio** de la sesión live encontrarás el archivo **`archlatam-install.log`**. Contiene el registro de la instalación y nos permite ver qué falló.

1. No apagues el equipo todavía: copia el archivo `archlatam-install.log` a un USB o súbelo desde la sesión live.
2. Abre un [issue en el repositorio de soporte](https://github.com/archlatam/support/issues/new/choose) y adjunta el archivo.
3. Cuéntanos tu versión de Core (por ejemplo `2.2`), si usas UEFI o BIOS, el gestor de arranque elegido (Limine o GRUB) y tu hardware.

:::caution[Revisa el log antes de publicarlo]
Los issues son públicos. Abre el archivo y verifica que no incluya contraseñas, claves ni datos personales (consulta la [política de la comunidad](/wiki/policy/)).
:::

## Idiomas de la wiki

La wiki está en español, inglés y portugués de Brasil. El español es la fuente principal; las otras versiones las mantiene la comunidad.

:::note[¿Falta algo?]
Cada página tiene un enlace para editarla en GitHub. Las correcciones son bienvenidas.
:::
