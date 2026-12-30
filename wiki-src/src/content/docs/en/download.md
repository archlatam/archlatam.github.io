---
title: "Download Core Linux"
description: "Official ISO, checksum and minimum requirements."
---

## The ISO

Stable: Fitz Roy 2.3.

| File | Download |
| --- | --- |
| `Core-desktop-2.3-x86_64.iso` | [Download ISO](https://repo.sourcecorearch.dpdns.org/isos/Core-desktop-2.3-x86_64.iso) · [mirror](https://pub-04b3c5b42a064156917ed392b1f1d587.r2.dev/isos/Core-desktop-2.3-x86_64.iso) · [SHA256](https://repo.sourcecorearch.dpdns.org/isos/Core-desktop-2.3-x86_64.iso.sha256) |

## Verify the download

Save the `.sha256` file in the same folder as the ISO and run:

```bash
sha256sum -c Core-desktop-2.3-x86_64.iso.sha256
```

It should show `OK`. If it fails, download the ISO again.

## Write it to a USB drive

### Linux

```bash
sudo dd if=Core-desktop-2.3-x86_64.iso of=/dev/sdX bs=4M status=progress && sync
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
