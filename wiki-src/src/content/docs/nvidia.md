---
title: Drivers NVIDIA
description: Cómo detecta e instala el instalador de Core Linux los drivers NVIDIA según la generación de tu GPU (open dkms, 580xx y 470xx).
---

Si tu equipo tiene una tarjeta gráfica NVIDIA, el instalador de [Calamares](/wiki/bootloader/#nuestro-instalador) la detecta y te ofrece instalar el driver correcto. Basta con dejar marcada la opción **Instalar drivers NVIDIA**.

## Qué driver se instala

El instalador elige el driver según la generación de la GPU:

| Generación | Ejemplos | Driver | Origen |
| --- | --- | --- | --- |
| Turing o superior | GTX 16xx, RTX 20, 30, 40 y 50 | `nvidia-open-dkms` | Repositorios oficiales de Arch Linux |
| Maxwell, Pascal y Volta | GTX 750, 9xx y 10xx, Titan X y Titan V, MX1xx | `nvidia-580xx-dkms` | Repositorio de ArchLatam |
| Kepler | GTX 6xx, 7xx y 8xx (series con chip GK), Quadro K, Tesla K | `nvidia-470xx-dkms` | Repositorio de ArchLatam |
| Fermi o anterior | GTX 4xx y 5xx | Sin soporte NVIDIA | Usa el driver libre `nouveau` |

:::note[¿Por qué tres ramas?]
NVIDIA fue retirando el soporte de las GPU más antiguas de sus drivers actuales. Por eso las ramas **580xx** y **470xx** se mantienen aparte, en el repositorio de ArchLatam, para que esas tarjetas sigan funcionando.
:::

## Qué paquetes se instalan

Con **Turing o superior**:

- `nvidia-open-dkms`, `nvidia-utils`, `nvidia-settings`
- `lib32-nvidia-utils` y `libva-nvidia-driver`

Con **Maxwell, Pascal o Volta**: `nvidia-580xx-dkms`, `nvidia-580xx-utils`, `nvidia-580xx-settings` y `lib32-nvidia-580xx-utils`.

Con **Kepler**: `nvidia-470xx-dkms`, `nvidia-470xx-utils`, `nvidia-470xx-settings` y `lib32-nvidia-470xx-utils`.

En todos los casos también se instalan los *headers* de cada kernel instalado (los necesita DKMS para compilar el módulo) y, de forma opcional, `nvidia-prime` para portátiles con gráfica híbrida.

## Qué configura el instalador

- `/etc/modprobe.d/nvidia.conf`: activa `nvidia_drm modeset=1`.
- `/etc/mkinitcpio.conf.d/nvidia.conf`: agrega los módulos `nvidia`, `nvidia_modeset`, `nvidia_uvm` y `nvidia_drm` al initramfs.
- Regenera el initramfs con `mkinitcpio -P`.

## Comprobar la instalación

```bash
lspci -nn | grep -i nvidia
nvidia-smi
pacman -Qs nvidia
```

`nvidia-smi` debe mostrar el nombre de tu GPU y la versión del driver.

## Si no se detecta tu GPU o no hay driver

- Si el instalador no detecta una GPU NVIDIA, no instala nada.
- Si la detecta pero no hay un driver compatible (Fermi o anterior), muestra un aviso. Desmarca **Instalar drivers NVIDIA** y se usará `nouveau`.
