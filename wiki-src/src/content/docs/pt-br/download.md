---
title: "Baixar o Core Linux"
description: "ISO oficial, checksum e requisitos mínimos."
---

## A ISO

Estável: Fitz Roy 2.3.

| Arquivo | Download |
| --- | --- |
| `Core-desktop-2.3-x86_64.iso` | [Baixar ISO](https://repo.sourcecorearch.dpdns.org/isos/Core-desktop-2.3-x86_64.iso) · [alternativo](https://pub-04b3c5b42a064156917ed392b1f1d587.r2.dev/isos/Core-desktop-2.3-x86_64.iso) · [SHA256](https://repo.sourcecorearch.dpdns.org/isos/Core-desktop-2.3-x86_64.iso.sha256) |

## Verificar o download

Salve o arquivo `.sha256` na mesma pasta da ISO e execute:

```bash
sha256sum -c Core-desktop-2.3-x86_64.iso.sha256
```

Deve aparecer `OK`. Se falhar, baixe a ISO novamente.

## Gravar em um pendrive

### Linux

```bash
sudo dd if=Core-desktop-2.3-x86_64.iso of=/dev/sdX bs=4M status=progress && sync
```

:::caution[Cuidado]
Troque `sdX` pelo seu pendrive. Se escolher o disco errado, você perde os dados dele.
:::

### Windows e macOS

Use Ventoy, Rufus ou balenaEtcher: escolha a ISO, escolha o pendrive e grave.

## Requisitos mínimos

| | |
| --- | --- |
| CPU | x86_64 (64 bits) |
| RAM | 4 GB (8 GB recomendados) |
| Disco | 80 GB livres |
| Boot | UEFI ou BIOS legacy |
