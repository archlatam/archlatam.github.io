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

O instalador cria este arquivo com a parte geral do menu: tempo de espera, nome e cores (paleta Tokyo Night) e a lembrança da última entrada escolhida. Ele é assim (resumido):

```
timeout: 5
default_entry: 2
interface_branding: Core Bootloader
interface_branding_color: 9ece6a
hash_mismatch_panic: no
remember_last_entry: yes

term_background: 1a1b26
backdrop: 1a1b26
term_foreground: c0caf5
# ... paleta de cores Tokyo Night ...

comment: machine-id=XXXXXXXX
```

- `timeout`: segundos antes de iniciar a entrada padrão.
- `default_entry`: entrada selecionada por padrão.
- `interface_branding` e `term_*`: nome e cores do menu.
- `remember_last_entry`: lembra a última entrada escolhida.
- Uma linha que começa com `/` é uma entrada do menu; com `//` é uma subentrada dentro de outra.

Se o instalador detectar outros sistemas (por exemplo, Windows), ele adiciona no final um grupo **Other systems and bootloaders** com uma subentrada por sistema, iniciada por *chainload*.

### Entradas do kernel e parâmetros

As entradas do Core Linux e de seus snapshots são mantidas pelas ferramentas do Limine, não escritas à mão. Os parâmetros do kernel e a ordem do menu ficam em `/etc/default/limine`:

```bash
sudo cat /etc/default/limine
```

Ali, `KERNEL_CMDLINE` define os parâmetros do kernel e `BOOT_ORDER` a ordem das entradas (kernel normal, `lts`, `fallback` e **Snapshots**). Se alterar algo, gere as entradas novamente com `sudo limine-mkinitcpio`.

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

No GRUB, os snapshots aparecem em um submenu por meio do [`grub-btrfs`](https://archlinux.org/packages/extra/any/grub-btrfs/). No Limine, os snapshots são exibidos no grupo **Snapshots** do menu.

Mais informações: [Snapper na ArchWiki](https://wiki.archlinux.org/title/Snapper).
