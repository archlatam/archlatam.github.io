---
title: "Core em uma máquina virtual"
description: "Teste o Core sem mexer no seu disco: QEMU/KVM, VirtualBox e VMware."
---

:::caution[Texto de exemplo]
Os passos desta página ainda precisam ser validados com a ISO real.
:::

## Configurações recomendadas

| | |
| --- | --- |
| RAM | 4 GB mínimo, 8 GB recomendados |
| CPU | 2 núcleos ou mais |
| Disco | 80 GB (o disco virtual cresce conforme o uso) |
| Firmware | UEFI |
| Gráficos | VirtIO ou aceleração 3D ativada |

## QEMU/KVM com virt-manager

A opção com melhor desempenho no Linux. Em um computador com Arch:

```bash
sudo pacman -S qemu-desktop libvirt virt-manager edk2-ovmf dnsmasq
sudo systemctl enable --now libvirtd.service
sudo usermod -aG libvirt $USER
```

Saia da sessão e entre de novo. No virt-manager, crie uma VM nova a partir da ISO e marque *UEFI* no firmware.

## VirtualBox

Disponível para Linux, Windows e macOS (Intel). Crie uma VM do tipo *Linux → Arch Linux (64-bit)*, ative *EFI* em Sistema e aumente a memória de vídeo para 128 MB.

## VMware

Escolha *Other Linux 6.x (64-bit)*, firmware UEFI e ative a aceleração 3D.

:::tip[Tela preta ou lenta]
Tente trocar o adaptador gráfico da VM ou iniciar com `nomodeset`.
:::
