---
title: "Core in a virtual machine"
description: "Try Core without touching your disk: QEMU/KVM, VirtualBox and VMware."
---

:::caution[Sample text]
The steps on this page still need to be validated with the real ISO.
:::

## Recommended settings

| | |
| --- | --- |
| RAM | 4 GB minimum, 8 GB recommended |
| CPU | 2 cores or more |
| Disk | 80 GB (the virtual disk grows as you use it) |
| Firmware | UEFI |
| Graphics | VirtIO or 3D acceleration enabled |

## QEMU/KVM with virt-manager

The best-performing option on Linux. On an Arch machine:

```bash
sudo pacman -S qemu-desktop libvirt virt-manager edk2-ovmf dnsmasq
sudo systemctl enable --now libvirtd.service
sudo usermod -aG libvirt $USER
```

Log out and back in. In virt-manager, create a new VM from the ISO and select *UEFI* as firmware.

## VirtualBox

Available on Linux, Windows and macOS (Intel). Create a *Linux → Arch Linux (64-bit)* VM, enable *EFI* under System and raise video memory to 128 MB.

## VMware

Choose *Other Linux 6.x (64-bit)*, UEFI firmware and enable 3D acceleration.

:::tip[Black or slow screen]
Try changing the VM's graphics adapter or booting with `nomodeset`.
:::
