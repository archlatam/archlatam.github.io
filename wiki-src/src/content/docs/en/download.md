---
title: "Download Core Linux"
description: "Official ISO, checksum and minimum requirements."
---

## The ISO

Stable: Fitz Roy 2.2 · Beta: Pampa 1.2.

| File | Download |
| --- | --- |
| `Core-desktop-2.2-x86_64.iso` | [ISO](https://pub-04b3c5b42a064156917ed392b1f1d587.r2.dev/iso/Core-desktop-2.2-x86_64.iso) · [SHA256](https://pub-04b3c5b42a064156917ed392b1f1d587.r2.dev/iso/Core-desktop-2.2-x86_64.iso.sha256) |
| `coreos-1.2-x86_64.iso` (Beta 1.2 «Pampa») | [ISO](https://pub-04b3c5b42a064156917ed392b1f1d587.r2.dev/iso/coreos-1.2-x86_64.iso) · [SHA256](https://pub-04b3c5b42a064156917ed392b1f1d587.r2.dev/iso/coreos-1.2-x86_64.iso.sha256) |

:::note[Beta 1.2 «Pampa»]
Test version that uses **dracut** instead of mkinitcpio. NVIDIA detection, Limine and the snapshot tools work the same as in Fitz Roy. It may have bugs.
:::

## Verify the download

Save the `.sha256` file in the same folder as the ISO and run:

```bash
# Fitz Roy 2.2
sha256sum -c Core-desktop-2.2-x86_64.iso.sha256
# Beta 1.2 «Pampa»
sha256sum -c coreos-1.2-x86_64.iso.sha256
```

It should show `OK`. If it fails, download the ISO again.

## Write it to a USB drive

### Linux

```bash
# Fitz Roy 2.2
sudo dd if=Core-desktop-2.2-x86_64.iso of=/dev/sdX bs=4M status=progress && sync
# Beta 1.2 «Pampa»
sudo dd if=coreos-1.2-x86_64.iso of=/dev/sdX bs=4M status=progress && sync
```

:::caution[Careful]
Replace `sdX` with your USB drive. If you pick the wrong disk, you lose its data.
:::

### Windows and macOS

Use Ventoy, Rufus or balenaEtcher: pick the ISO, pick the USB drive and write.

## Minimum requirements

| | |
| --- | --- |
| CPU | x86_64 (64-bit) |
| RAM | 4 GB (8 GB recommended) |
| Disk | 80 GB free |
| Boot | UEFI or legacy BIOS |
