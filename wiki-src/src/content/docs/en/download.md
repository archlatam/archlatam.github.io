---
title: "Download Core Linux"
description: "Official ISO, checksum and minimum requirements."
---

## The ISO

Latest published ISO.

| File | Download |
| --- | --- |
| `Core-2.1-x86_64.iso` | [ISO](https://drive.google.com/file/d/1N0831HnsLBP53kGG7PjpGCMVE-d2Wpo4/view?usp=drive_link) · [SHA256](https://drive.google.com/file/d/1ysr726XXQGTUPz8Aw86orjCjvxdO_F_U/view?usp=drive_link) |

## Verify the download

Save the `.sha256` file in the same folder as the ISO and run:

```bash
sha256sum -c Core-2.1-x86_64.iso.sha256
```

It should show `OK`. If it fails, download the ISO again.

## Write it to a USB drive

### Linux

```bash
sudo dd if=Core-2.1-x86_64.iso of=/dev/sdX bs=4M status=progress && sync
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
