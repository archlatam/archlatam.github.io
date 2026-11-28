---
title: Bootloader
description: GRUB y Limine en Core Linux, el archivo limine.conf y cómo arrancar desde un snapshot para recuperar el sistema.
---

El bootloader (gestor de arranque) es el primer programa que se ejecuta al encender el equipo: carga el kernel de Linux y el initramfs. Core Linux ofrece dos, y **el instalador usa Limine por defecto**.

| | Limine (por defecto) | GRUB |
| --- | --- | --- |
| Configuración | `/boot/limine.conf` | `/boot/grub/grub.cfg` (generado) |
| Cómo se edita | Archivo de texto simple, a mano | Se edita `/etc/default/grub` y se ejecuta `grub-mkconfig` |

## Nuestro instalador

Core Linux se instala con [Calamares](https://calamares.io/), un instalador gráfico de código abierto. Usamos una versión adaptada para el proyecto, cuyo código está en [Codeberg](https://codeberg.org/m4teo/calamares/src/branch/calamares-dev). Durante la instalación puedes elegir **Limine** (por defecto) o **GRUB** como bootloader, y el instalador deja su configuración lista (`/boot/limine.conf` en el caso de Limine).

## Limine

[Limine](https://github.com/limine-bootloader/limine) es un gestor de arranque moderno y ligero, con una configuración muy simple. Documentación oficial de Arch Linux: [Limine en la ArchWiki](https://wiki.archlinux.org/title/Limine).

### El archivo de configuración

Para verlo necesitas permisos de administrador, porque `/boot` solo es legible por root:

```bash
sudo cat /boot/limine.conf
```

Su estructura es esta (ejemplo simplificado; el tuyo tendrá tus propios valores):

```
timeout: 5

/Core Linux
protocol: linux
path: boot():/vmlinuz-linux
cmdline: root=UUID=XXXX rw quiet
module_path: boot():/initramfs-linux.img
```

- `timeout`: segundos antes de arrancar la entrada por defecto.
- Una línea que empieza con `/` es una entrada del menú.
- `protocol`, `path`, `cmdline` y `module_path` indican cómo cargar el kernel, sus parámetros y el initramfs.
- Una entrada con `//` es una subentrada, que aparece dentro de otra (por ejemplo, para agrupar opciones avanzadas o snapshots).

Más detalles en la [documentación de configuración de Limine](https://github.com/limine-bootloader/limine/blob/trunk/CONFIG.md).

:::caution[Edita con cuidado]
El archivo pertenece a root. Haz una copia antes de modificarlo: `sudo cp /boot/limine.conf /boot/limine.conf.bak`. Un error de sintaxis puede dejar el equipo sin arrancar.
:::

## GRUB

[GRUB](https://www.gnu.org/software/grub/) es el gestor de arranque clásico, muy compatible y con muchas opciones. Documentación: [GRUB en la ArchWiki](https://wiki.archlinux.org/title/GRUB).

Su `grub.cfg` no se edita a mano: se cambian los ajustes en `/etc/default/grub` y se regenera con:

```bash
sudo grub-mkconfig -o /boot/grub/grub.cfg
```

## Arrancar desde un snapshot (recuperación)

Si el sistema usa Btrfs con snapshots y una actualización o un cambio lo deja inestable, puedes arrancar una versión anterior desde un snapshot:

1. Reinicia y abre el menú del bootloader.
2. Elige la entrada de snapshots y selecciona el más reciente que funcionaba.
3. Arranca y comprueba que todo está bien antes de restaurar ese estado.

Con GRUB, los snapshots aparecen en un submenú mediante [`grub-btrfs`](https://archlinux.org/packages/extra/any/grub-btrfs/). Con Limine se muestran como subentradas del menú.

Más información: [Snapper en la ArchWiki](https://wiki.archlinux.org/title/Snapper).
