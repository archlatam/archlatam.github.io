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

El instalador crea este archivo con la parte general del menú: tiempo de espera, nombre y colores (paleta Tokyo Night), y que se recuerde la última entrada elegida. Se ve así (resumido):

```
timeout: 5
default_entry: 2
interface_branding: Core Bootloader
interface_branding_color: 9ece6a
hash_mismatch_panic: no
remember_last_entry: yes

term_background: 1a1b26
backdrop: 1a1b26
term_foreground: c0caf5
# ... paleta de colores Tokyo Night ...

comment: machine-id=XXXXXXXX
```

- `timeout`: segundos antes de arrancar la entrada por defecto.
- `default_entry`: entrada seleccionada por defecto.
- `interface_branding` y `term_*`: nombre y colores del menú.
- `remember_last_entry`: recuerda la última entrada que elegiste.
- Una línea que empieza con `/` es una entrada del menú; con `//` es una subentrada dentro de otra.

Si el instalador detecta otros sistemas (por ejemplo Windows), agrega al final un grupo **Other systems and bootloaders** con una subentrada por sistema, que se inicia por *chainload*.

### Entradas del kernel y parámetros

Las entradas de Core Linux y de sus snapshots las mantienen las herramientas de Limine, no se escriben a mano. Los parámetros del kernel y el orden del menú están en `/etc/default/limine`:

```bash
sudo cat /etc/default/limine
```

Allí `KERNEL_CMDLINE` define los parámetros del kernel y `BOOT_ORDER` el orden de las entradas (kernel normal, `lts`, `fallback` y **Snapshots**). Si cambias algo, regenera las entradas con `sudo limine-mkinitcpio`.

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

Con GRUB, los snapshots aparecen en un submenú mediante [`grub-btrfs`](https://archlinux.org/packages/extra/any/grub-btrfs/). Con Limine, los snapshots se muestran en el grupo **Snapshots** del menú.

Más información: [Snapper en la ArchWiki](https://wiki.archlinux.org/title/Snapper).
