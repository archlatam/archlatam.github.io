---
title: "Descargar Core Linux"
description: "ISO oficial, checksum y requisitos mínimos."
---

## La ISO

Última ISO publicada.

| Archivo | Descarga |
| --- | --- |
| `Core-2.1-x86_64.iso` | [ISO](https://drive.google.com/file/d/1N0831HnsLBP53kGG7PjpGCMVE-d2Wpo4/view?usp=drive_link) · [SHA256](https://drive.google.com/file/d/1ysr726XXQGTUPz8Aw86orjCjvxdO_F_U/view?usp=drive_link) |

## Verificar la descarga

Guarda el archivo `.sha256` en la misma carpeta que la ISO y ejecuta:

```bash
sha256sum -c Core-2.1-x86_64.iso.sha256
```

Debe mostrar `OK`. Si falla, descarga la ISO de nuevo.

## Grabar en un USB

### Linux

```bash
sudo dd if=Core-2.1-x86_64.iso of=/dev/sdX bs=4M status=progress && sync
```

:::caution[Cuidado]
Cambia `sdX` por tu USB. Si eliges el disco equivocado, pierdes sus datos.
:::

### Windows y macOS

Usa Ventoy, Rufus o balenaEtcher: elige la ISO, elige el USB y graba.

## Requisitos mínimos

| | |
| --- | --- |
| CPU | x86_64 (64 bits) |
| RAM | 4 GB (8 GB recomendados) |
| Disco | 80 GB libres |
| Arranque | UEFI o BIOS legacy |
