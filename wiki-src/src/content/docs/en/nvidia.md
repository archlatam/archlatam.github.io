---
title: NVIDIA drivers
description: How the Core Linux installer detects and installs NVIDIA drivers depending on your GPU generation (open dkms, 580xx and 470xx).
---

If your computer has an NVIDIA graphics card, the [Calamares](/wiki/en/bootloader/#our-installer) installer detects it and offers to install the right driver. Just leave the **Install NVIDIA drivers** option checked.

## Which driver is installed

The installer picks the driver according to the GPU generation:

| Generation | Examples | Driver | Source |
| --- | --- | --- | --- |
| Turing or newer | GTX 16xx, RTX 20, 30, 40 and 50 | `nvidia-open-dkms` | Official Arch Linux repositories |
| Maxwell, Pascal and Volta | GTX 750, 9xx and 10xx, Titan X and Titan V, MX1xx | `nvidia-580xx-dkms` | ArchLatam repository |
| Kepler | GTX 6xx, 7xx and 8xx (GK chip series), Quadro K, Tesla K | `nvidia-470xx-dkms` | ArchLatam repository |
| Fermi or older | GTX 4xx and 5xx | No NVIDIA support | Uses the free `nouveau` driver |

:::note[Why three branches?]
NVIDIA has been dropping support for older GPUs from its current drivers. That is why the **580xx** and **470xx** branches are maintained separately, in the ArchLatam repository, so those cards keep working.
:::

## Which packages are installed

With **Turing or newer**:

- `nvidia-open-dkms`, `nvidia-utils`, `nvidia-settings`
- `lib32-nvidia-utils` and `libva-nvidia-driver`

With **Maxwell, Pascal or Volta**: `nvidia-580xx-dkms`, `nvidia-580xx-utils`, `nvidia-580xx-settings` and `lib32-nvidia-580xx-utils`.

With **Kepler**: `nvidia-470xx-dkms`, `nvidia-470xx-utils`, `nvidia-470xx-settings` and `lib32-nvidia-470xx-utils`.

In every case the *headers* of each installed kernel are also installed (DKMS needs them to build the module), and optionally `nvidia-prime` for laptops with hybrid graphics.

## What the installer configures

- `/etc/modprobe.d/nvidia.conf`: enables `nvidia_drm modeset=1`.
- `/etc/mkinitcpio.conf.d/nvidia.conf`: adds the `nvidia`, `nvidia_modeset`, `nvidia_uvm` and `nvidia_drm` modules to the initramfs.
- Regenerates the initramfs with `mkinitcpio -P`.

## Checking the installation

```bash
lspci -nn | grep -i nvidia
nvidia-smi
pacman -Qs nvidia
```

`nvidia-smi` should show your GPU name and the driver version.

## If your GPU is not detected or has no driver

- If the installer does not detect an NVIDIA GPU, it installs nothing.
- If it detects one but no compatible driver exists (Fermi or older), it shows a warning. Uncheck **Install NVIDIA drivers** and `nouveau` will be used.
