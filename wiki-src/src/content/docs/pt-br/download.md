---
title: "Baixar o Core Linux"
description: "ISO oficial, checksum e requisitos mínimos."
---

## A ISO

Última ISO publicada.

| Arquivo | Download |
| --- | --- |
| `Core-2.1-x86_64.iso` | [ISO](https://drive.google.com/file/d/1alPkdq1s5n5YAdSnVG_8jeWuOHtdj01T/view?usp=drive_link) · [SHA256](https://drive.google.com/file/d/1gf3US_woiPkmhJ8hZrloImTA0v3SvDEa/view?usp=drive_link) |

## Verificar o download

Salve o arquivo `.sha256` na mesma pasta da ISO e execute:

```bash
sha256sum -c Core-2.1-x86_64.iso.sha256
```

Deve aparecer `OK`. Se falhar, baixe a ISO novamente.

## Gravar em um pendrive

### Linux

```bash
sudo dd if=Core-2.1-x86_64.iso of=/dev/sdX bs=4M status=progress && sync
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
