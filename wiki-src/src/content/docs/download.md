---
title: "Descargar Core Linux"
description: "ISO oficial, checksum y requisitos mínimos."
banner:
  content: "Preparando las versiones para 2027."
---

## La ISO

Estable: Fitz Roy 2.3.

| Archivo | Descarga |
| --- | --- |
| `Core-desktop-2.3-x86_64.iso` | Por ahora no hay descargas disponibles. |

## Verificar la descarga

Guarda el archivo `.sha256` en la misma carpeta que la ISO y ejecuta:

```bash
sha256sum -c Core-desktop-2.3-x86_64.iso.sha256
```

Debe mostrar `OK`. Si falla, descarga la ISO de nuevo.

## Grabar en un USB

### Linux

```bash
sudo dd if=Core-desktop-2.3-x86_64.iso of=/dev/sdX bs=4M status=progress && sync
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
