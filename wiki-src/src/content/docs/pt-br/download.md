---
title: "Baixar o Core Linux"
description: "ISO oficial, checksum e requisitos mínimos."
---

## A ISO

Estável: Fitz Roy 2.2 · Beta: Pampa 1.2.

| Arquivo | Download |
| --- | --- |
| `Core-desktop-2.2-x86_64.iso` | [ISO](https://pub-04b3c5b42a064156917ed392b1f1d587.r2.dev/iso/Core-desktop-2.2-x86_64.iso) · [SHA256](https://pub-04b3c5b42a064156917ed392b1f1d587.r2.dev/iso/Core-desktop-2.2-x86_64.iso.sha256) |
| `coreos-1.2-x86_64.iso` (Beta 1.2 «Pampa») | [ISO](https://pub-04b3c5b42a064156917ed392b1f1d587.r2.dev/iso/coreos-1.2-x86_64.iso) · [SHA256](https://pub-04b3c5b42a064156917ed392b1f1d587.r2.dev/iso/coreos-1.2-x86_64.iso.sha256) |

:::note[Beta 1.2 «Pampa»]
Versão de teste que usa **dracut** em vez de mkinitcpio. A detecção de NVIDIA, o Limine e as ferramentas de snapshots funcionam como no Fitz Roy. Pode ter erros.
:::

## Verificar o download

Salve o arquivo `.sha256` na mesma pasta da ISO e execute:

```bash
# Fitz Roy 2.2
sha256sum -c Core-desktop-2.2-x86_64.iso.sha256
# Beta 1.2 «Pampa»
sha256sum -c coreos-1.2-x86_64.iso.sha256
```

Deve aparecer `OK`. Se falhar, baixe a ISO novamente.

## Gravar em um pendrive

### Linux

```bash
# Fitz Roy 2.2
sudo dd if=Core-desktop-2.2-x86_64.iso of=/dev/sdX bs=4M status=progress && sync
# Beta 1.2 «Pampa»
sudo dd if=coreos-1.2-x86_64.iso of=/dev/sdX bs=4M status=progress && sync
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
