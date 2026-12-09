---
title: "Descargar Core Linux"
description: "ISO oficial, checksum y requisitos mínimos."
---

## La ISO

Última ISO publicada.

| Archivo | Descarga |
| --- | --- |
| `Core-desktop-2.2-x86_64.iso` | [ISO](https://pub-04b3c5b42a064156917ed392b1f1d587.r2.dev/iso/Core-desktop-2.2-x86_64.iso) · [SHA256](https://pub-04b3c5b42a064156917ed392b1f1d587.r2.dev/iso/Core-desktop-2.2-x86_64.iso.sha256) |

## Verificar la descarga

Guarda el archivo `.sha256` en la misma carpeta que la ISO y ejecuta:

```bash
sha256sum -c Core-desktop-2.2-x86_64.iso.sha256
```

Debe mostrar `OK`. Si falla, descarga la ISO de nuevo.

## Grabar en un USB

### Linux

```bash
sudo dd if=Core-desktop-2.2-x86_64.iso of=/dev/sdX bs=4M status=progress && sync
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
