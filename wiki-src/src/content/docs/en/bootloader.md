---
title: Bootloader
description: GRUB and Limine in Core Linux, the limine.conf file, and how to boot from a snapshot to recover the system.
---

The bootloader is the first program that runs when the computer starts: it loads the Linux kernel and the initramfs. Core Linux offers two, and **the installer uses Limine by default**.

| | Limine (default) | GRUB |
| --- | --- | --- |
| Configuration | `/boot/limine.conf` | `/boot/grub/grub.cfg` (generated) |
| How to edit | Plain text file, by hand | Edit `/etc/default/grub` and run `grub-mkconfig` |

## Our installer

Core Linux is installed with [Calamares](https://calamares.io/), an open-source graphical installer. We use a version adapted for the project, whose code lives on [Codeberg](https://codeberg.org/m4teo/calamares/src/branch/calamares-dev). During installation you can choose **Limine** (default) or **GRUB** as the bootloader, and the installer sets up its configuration for you (`/boot/limine.conf` in the case of Limine).

## Limine

[Limine](https://github.com/limine-bootloader/limine) is a modern, lightweight bootloader with a very simple configuration. Official Arch Linux documentation: [Limine on the ArchWiki](https://wiki.archlinux.org/title/Limine).

### The configuration file

You need administrator privileges to view it, because `/boot` is only readable by root:

```bash
sudo cat /boot/limine.conf
```

Its structure looks like this (simplified example; yours will have its own values):

```
timeout: 5

/Core Linux
protocol: linux
path: boot():/vmlinuz-linux
cmdline: root=UUID=XXXX rw quiet
module_path: boot():/initramfs-linux.img
```

- `timeout`: seconds before the default entry boots.
- A line starting with `/` is a menu entry.
- `protocol`, `path`, `cmdline` and `module_path` say how to load the kernel, its parameters and the initramfs.
- An entry starting with `//` is a sub-entry shown inside another one (for example, to group advanced options or snapshots).

More details in the [Limine configuration documentation](https://github.com/limine-bootloader/limine/blob/trunk/CONFIG.md).

:::caution[Edit with care]
The file is owned by root. Back it up before changing it: `sudo cp /boot/limine.conf /boot/limine.conf.bak`. A syntax error can leave the system unable to boot.
:::

## GRUB

[GRUB](https://www.gnu.org/software/grub/) is the classic bootloader, highly compatible and feature-rich. Documentation: [GRUB on the ArchWiki](https://wiki.archlinux.org/title/GRUB).

Its `grub.cfg` is not edited by hand: change the settings in `/etc/default/grub` and regenerate it with:

```bash
sudo grub-mkconfig -o /boot/grub/grub.cfg
```

## Booting from a snapshot (recovery)

If the system uses Btrfs with snapshots and an update or a change leaves it unstable, you can boot an earlier version from a snapshot:

1. Reboot and open the bootloader menu.
2. Choose the snapshots entry and select the most recent one that worked.
3. Boot and check that everything is fine before restoring that state.

With GRUB, snapshots appear in a submenu through [`grub-btrfs`](https://archlinux.org/packages/extra/any/grub-btrfs/). With Limine they are shown as menu sub-entries.

More information: [Snapper on the ArchWiki](https://wiki.archlinux.org/title/Snapper).
