---
title: "Core en una máquina virtual"
description: "Probar Core sin tocar tu disco: QEMU/KVM, VirtualBox y VMware."
---

:::caution[Texto de ejemplo]
Los pasos de esta página están por validar con la ISO real.
:::

## Ajustes recomendados

| | |
| --- | --- |
| RAM | 4 GB mínimo, 8 GB recomendados |
| CPU | 2 núcleos o más |
| Disco | 80 GB (el disco virtual crece según uso) |
| Firmware | UEFI |
| Gráficos | VirtIO o aceleración 3D activada |

## QEMU/KVM con virt-manager

La opción con mejor rendimiento en Linux. En un equipo Arch:

```bash
sudo pacman -S qemu-desktop libvirt virt-manager edk2-ovmf dnsmasq
sudo systemctl enable --now libvirtd.service
sudo usermod -aG libvirt $USER
```

Cierra sesión y vuelve a entrar. En virt-manager crea una VM nueva desde la ISO y marca *UEFI* en el firmware.

## VirtualBox

Disponible en Linux, Windows y macOS (Intel). Crea una VM de tipo *Linux → Arch Linux (64-bit)*, activa *EFI* en Sistema y sube la memoria de vídeo a 128 MB.

## VMware

Elige *Other Linux 6.x (64-bit)*, firmware UEFI y activa la aceleración 3D.

:::tip[Pantalla negra o lenta]
Prueba cambiar el adaptador gráfico de la VM o el modo de arranque con `nomodeset`.
:::
