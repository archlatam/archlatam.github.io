---
title: "Welcome to the ArchLatam wiki"
description: "Everything you need to download, install and use Core Linux."
---

## What is Core Linux?

Core is an Arch Linux-based ISO prepared by the ArchLatam community: Calamares graphical installer, KDE Plasma or GNOME desktop, GRUB or Limine bootloader, snapshots and automatic NVIDIA card detection.

![Core Linux desktop with KDE Plasma](/media/desktop-fitz-roy.png)

Current version: **Core 2.2 «Fitz Roy»**.

## The shortest path

1. [Download the ISO](/wiki/en/download/) and verify the checksum.
2. Write it to a USB drive or [try it in a virtual machine](/wiki/en/virtualization/).
3. Boot into live mode and open the installer.
4. Read the [community policy](/wiki/en/policy/) before asking for help.

## If the installation fails

If the installer stops with an error, you will find the file **`archlatam-install.log`** on the **Desktop** of the live session. It contains the installation log and lets us see what went wrong.

1. Do not shut the computer down yet: copy `archlatam-install.log` to a USB drive or upload it from the live session.
2. Open an [issue in the support repository](https://github.com/archlatam/support/issues/new/choose) and attach the file.
3. Tell us your Core version (for example `2.2`), whether you use UEFI or BIOS, the bootloader you chose (Limine or GRUB) and your hardware.

:::caution[Review the log before posting it]
Issues are public. Open the file and check that it contains no passwords, keys or personal data (see the [community policy](/wiki/en/policy/)).
:::

## Wiki languages

The wiki is available in Spanish, English and Brazilian Portuguese. Spanish is the main source; the other versions are maintained by the community.

:::note[Something missing?]
Every page has a link to edit it on GitHub. Corrections are welcome.
:::
