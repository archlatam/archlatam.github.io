---
title: Gerenciador de boot
description: GRUB e Limine no Core Linux, o arquivo limine.conf e como iniciar a partir de um snapshot para recuperar o sistema.
---

O gerenciador de boot (bootloader) é o primeiro programa executado ao ligar o computador: ele carrega o kernel do Linux e o initramfs. O Core Linux oferece dois, e **o instalador usa o Limine por padrão**.

| | Limine (padrão) | GRUB |
| --- | --- | --- |
| Configuração | `/boot/limine.conf` | `/boot/grub/grub.cfg` (gerado) |
| Como editar | Arquivo de texto simples, à mão | Edite `/etc/default/grub` e execute `grub-mkconfig` |

## Nosso instalador

O Core Linux é instalado com o [Calamares](https://calamares.io/), um instalador gráfico de código aberto. Usamos uma versão adaptada para o projeto, cujo código está no [Codeberg](https://codeberg.org/m4teo/calamares/src/branch/calamares-dev). Durante a instalação você pode escolher o **Limine** (padrão) ou o **GRUB** como gerenciador de boot, e o instalador deixa a configuração pronta (`/boot/limine.conf` no caso do Limine).

## Limine

O [Limine](https://github.com/limine-bootloader/limine) é um gerenciador de boot moderno e leve, com configuração muito simples. Documentação oficial do Arch Linux: [Limine na ArchWiki](https://wiki.archlinux.org/title/Limine).

### O arquivo de configuração

Para vê-lo você precisa de privilégios de administrador, porque o `/boot` só pode ser lido pelo root:

```bash
sudo cat /boot/limine.conf
```

Sua estrutura é esta (exemplo simplificado; o seu terá seus próprios valores):

```
timeout: 5

/Core Linux
protocol: linux
path: boot():/vmlinuz-linux
cmdline: root=UUID=XXXX rw quiet
module_path: boot():/initramfs-linux.img
```

- `timeout`: segundos antes de iniciar a entrada padrão.
- Uma linha que começa com `/` é uma entrada do menu.
- `protocol`, `path`, `cmdline` e `module_path` indicam como carregar o kernel, seus parâmetros e o initramfs.
- Uma entrada com `//` é uma subentrada, exibida dentro de outra (por exemplo, para agrupar opções avançadas ou snapshots).

Mais detalhes na [documentação de configuração do Limine](https://github.com/limine-bootloader/limine/blob/trunk/CONFIG.md).

:::caution[Edite com cuidado]
O arquivo pertence ao root. Faça uma cópia antes de modificá-lo: `sudo cp /boot/limine.conf /boot/limine.conf.bak`. Um erro de sintaxe pode deixar o sistema sem iniciar.
:::

## GRUB

O [GRUB](https://www.gnu.org/software/grub/) é o gerenciador de boot clássico, muito compatível e cheio de opções. Documentação: [GRUB na ArchWiki](https://wiki.archlinux.org/title/GRUB).

O `grub.cfg` não se edita à mão: altere as configurações em `/etc/default/grub` e gere-o novamente com:

```bash
sudo grub-mkconfig -o /boot/grub/grub.cfg
```

## Iniciar a partir de um snapshot (recuperação)

Se o sistema usa Btrfs com snapshots e uma atualização ou alteração o deixa instável, você pode iniciar uma versão anterior a partir de um snapshot:

1. Reinicie e abra o menu do gerenciador de boot.
2. Escolha a entrada de snapshots e selecione o mais recente que funcionava.
3. Inicie e confirme que tudo está bem antes de restaurar esse estado.

No GRUB, os snapshots aparecem em um submenu por meio do [`grub-btrfs`](https://archlinux.org/packages/extra/any/grub-btrfs/). No Limine, são exibidos como subentradas do menu.

Mais informações: [Snapper na ArchWiki](https://wiki.archlinux.org/title/Snapper).
