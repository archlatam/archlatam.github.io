---
title: "Descargar Core Linux"
description: "ISO oficial, checksum y requisitos mínimos."
---

## La ISO

Estable: Fitz Roy 2.2 · Beta: Pampa 1.2.

| Archivo | Descarga |
| --- | --- |
| `Core-desktop-2.2-x86_64.iso` | [ISO](https://pub-04b3c5b42a064156917ed392b1f1d587.r2.dev/iso/Core-desktop-2.2-x86_64.iso) · [SHA256](https://pub-04b3c5b42a064156917ed392b1f1d587.r2.dev/iso/Core-desktop-2.2-x86_64.iso.sha256) |
| `coreos-1.2-x86_64.iso` (Beta 1.2 «Pampa») | [ISO](https://pub-04b3c5b42a064156917ed392b1f1d587.r2.dev/iso/coreos-1.2-x86_64.iso) · [SHA256](https://pub-04b3c5b42a064156917ed392b1f1d587.r2.dev/iso/coreos-1.2-x86_64.iso.sha256) |

:::note[Beta 1.2 «Pampa»]
Versión de prueba que usa **dracut** en lugar de mkinitcpio. La detección de NVIDIA, Limine y las herramientas de snapshots funcionan igual que en Fitz Roy. Puede tener errores.
:::

## Verificar la descarga

Guarda el archivo `.sha256` en la misma carpeta que la ISO y ejecuta:

```bash
# Fitz Roy 2.2
sha256sum -c Core-desktop-2.2-x86_64.iso.sha256
# Beta 1.2 «Pampa»
sha256sum -c coreos-1.2-x86_64.iso.sha256
```

Debe mostrar `OK`. Si falla, descarga la ISO de nuevo.

## Grabar en un USB

### Linux

```bash
# Fitz Roy 2.2
sudo dd if=Core-desktop-2.2-x86_64.iso of=/dev/sdX bs=4M status=progress && sync
# Beta 1.2 «Pampa»
sudo dd if=coreos-1.2-x86_64.iso of=/dev/sdX bs=4M status=progress && sync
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
