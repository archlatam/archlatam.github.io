---
title: Drivers NVIDIA
description: Como o instalador do Core Linux detecta e instala os drivers NVIDIA conforme a geração da sua GPU (open dkms, 580xx e 470xx).
---

Se o seu computador tem uma placa de vídeo NVIDIA, o instalador [Calamares](/wiki/pt-br/bootloader/#nosso-instalador) a detecta e oferece instalar o driver correto. Basta deixar marcada a opção **Instalar drivers NVIDIA**.

## Qual driver é instalado

O instalador escolhe o driver conforme a geração da GPU:

| Geração | Exemplos | Driver | Origem |
| --- | --- | --- | --- |
| Turing ou mais recente | GTX 16xx, RTX 20, 30, 40 e 50 | `nvidia-open-dkms` | Repositórios oficiais do Arch Linux |
| Maxwell, Pascal e Volta | GTX 750, 9xx e 10xx, Titan X e Titan V, MX1xx | `nvidia-580xx-dkms` | Repositório do ArchLatam |
| Kepler | GTX 6xx, 7xx e 8xx (séries com chip GK), Quadro K, Tesla K | `nvidia-470xx-dkms` | Repositório do ArchLatam |
| Fermi ou anterior | GTX 4xx e 5xx | Sem suporte da NVIDIA | Usa o driver livre `nouveau` |

:::note[Por que três ramos?]
A NVIDIA foi removendo o suporte às GPUs mais antigas dos seus drivers atuais. Por isso os ramos **580xx** e **470xx** são mantidos à parte, no repositório do ArchLatam, para que essas placas continuem funcionando.
:::

## Quais pacotes são instalados

Com **Turing ou mais recente**:

- `nvidia-open-dkms`, `nvidia-utils`, `nvidia-settings`
- `lib32-nvidia-utils` e `libva-nvidia-driver`

Com **Maxwell, Pascal ou Volta**: `nvidia-580xx-dkms`, `nvidia-580xx-utils`, `nvidia-580xx-settings` e `lib32-nvidia-580xx-utils`.

Com **Kepler**: `nvidia-470xx-dkms`, `nvidia-470xx-utils`, `nvidia-470xx-settings` e `lib32-nvidia-470xx-utils`.

Em todos os casos, também são instalados os *headers* de cada kernel instalado (o DKMS precisa deles para compilar o módulo) e, opcionalmente, o `nvidia-prime` para notebooks com gráficos híbridos.

## O que o instalador configura

- `/etc/modprobe.d/nvidia.conf`: ativa `nvidia_drm modeset=1`.
- `/etc/mkinitcpio.conf.d/nvidia.conf`: adiciona os módulos `nvidia`, `nvidia_modeset`, `nvidia_uvm` e `nvidia_drm` ao initramfs.
- Gera novamente o initramfs com `mkinitcpio -P`.

## Verificar a instalação

```bash
lspci -nn | grep -i nvidia
nvidia-smi
pacman -Qs nvidia
```

O `nvidia-smi` deve mostrar o nome da sua GPU e a versão do driver.

## Se a sua GPU não for detectada ou não houver driver

- Se o instalador não detectar uma GPU NVIDIA, ele não instala nada.
- Se detectar uma, mas não existir driver compatível (Fermi ou anterior), mostra um aviso. Desmarque **Instalar drivers NVIDIA** e o `nouveau` será usado.
