---
title: "Automated Upgrade to Veeam v13.2"
description: "Easy PowerShell script to upgrade Veeam Backup & Replication!"
date: 2026-12-29
draft: false
tags: ["veeam", "powershell", "powershell 7", "13.2", "v13.2", "automation", "unattended", "upgrade", "vbr", "em", "cloud connect", "vcsp"]
categories: ["Post"]
---

It's become a bit of a tradition. Ever since Veeam Backup & Replication v10, I've been writing PowerShell scripts to automate the upgrade process. I [blogged about the v11 version]({{< relref "post/veeam-unattended-upgrade-v11.md" >}}), and v12, v12.1, and v13 all followed.

Veeam Backup & Replication 13.2 was released earlier this month, so you can probably guess what comes next... 😊

I'm happy to announce that the [upgrade script for v13.2](https://github.com/VeeamHub/powershell/tree/master/BR-UpgradeV13.2) is now available on VeeamHub! It supports the following products:

- Veeam Backup & Replication
- Veeam Backup Enterprise Manager

***Includes support for Veeam Cloud Connect environments!***

## What it does

Run the script on the server you want to upgrade and it takes care of the following:

1. Checks for a pending reboot and makes sure your current version can be upgraded
2. Downloads the 13.2 ISO, if you don't provide one, and validates it
3. Enables maintenance mode and waits for active sessions to finish (*Cloud Connect only*)
4. Performs a Configuration Backup
5. Upgrades Enterprise Manager and/or Veeam Backup & Replication, depending on what's installed

By default, your backup infrastructure components (proxies, repositories, etc.) are upgraded as well.

## What changed since the v13 script

### PowerShell 7

This was the big one. The v13 cmdlets only run in PowerShell 7, but the v12 cmdlets only run in Windows PowerShell 5.1. So what do you do when a script starts on v12 and finishes on v13?

The script now requires PowerShell 7.2 or newer. If your server is still on v12, it opens a Windows PowerShell 5.1 session behind the scenes to run the pre-upgrade steps. You don't have to do a thing!

### Other improvements

- **License file is now optional:** Your installed license is kept unless you specify a new one. Previously, a license file was required to upgrade Enterprise Manager.
- **Better reboot checks:** The script now tells you *why* a reboot is needed and no longer gets hung up on leftover file operations.
- **Safer to re-run:** Products already on 13.2 are skipped.
- **Service accounts:** The password is now passed as a `SecureString`, and the new `PreserveServiceAccount` parameter keeps your existing account.

## Requirements

- Veeam Backup & Replication / Enterprise Manager **12.3.1** (build 12.3.1.1139) or newer
- Windows Server 2022 or 2025
  - Other versions might work but are untested.
- [PowerShell 7.2](https://learn.microsoft.com/en-us/powershell/scripting/install/installing-powershell-on-windows) or newer
- An account with Administrator access to the Veeam server
- Free disk space, based on Veeam's [upgrade checklist](https://helpcenter.veeam.com/docs/vbr/userguide/upgrade_vbr_byb.html?ver=13) (about 83 GB)

## Before you upgrade

I HIGHLY recommend reading Veeam's [upgrade checklist](https://helpcenter.veeam.com/docs/vbr/userguide/upgrade_vbr_byb.html?ver=13) and the [13.2 release notes](https://helpcenter.veeam.com/rn/veeam_backup_13_2_release_notes.html) first. Here are a few more things to know:

- **Back up the Enterprise Manager database.** The script doesn't do this for you.
- **Upgrade Enterprise Manager first** if it's installed on a separate server.
- **Make sure no jobs are running.** Outside of Cloud Connect, the script doesn't wait for them to finish before stopping the Veeam services.
- **Check your Veeam Agents.** Managed agents for Windows and Linux older than 6.3.1 stop working after the upgrade.
- **Look for other Veeam software on the server.** It'll be taken offline during the upgrade.
- **Remove old answer files.** If you've used one of my upgrade scripts on this server before, delete any `*AnswerFile_upgrade.xml` files in `C:\temp\veeam-upgrade`. Otherwise, the old settings will be used.

## Running the script

Open **PowerShell 7** as an Administrator on your Veeam server.

### PowerShell: Download the script

- Saves the script to your current folder

```powershell
Invoke-WebRequest -Uri "https://raw.githubusercontent.com/VeeamHub/powershell/master/BR-UpgradeV13.2/Update-Veeam.ps1" -OutFile ".\Update-Veeam.ps1"
```

### PowerShell: Start the upgrade

- Downloads the ISO from Veeam and keeps your current license

```powershell
.\Update-Veeam.ps1
```

- Already have the ISO? Use this instead.

```powershell
.\Update-Veeam.ps1 -ISO "C:\VeeamBackup&Replication_13.2.0.193_20261126.iso"
```

To see all available parameters and examples:

```powershell
Get-Help .\Update-Veeam.ps1 -Full
```

**Note:** If you specify a service account password, it's saved in plain text in the answer file as that's what the Veeam installer requires. Make sure to delete the answer files in `C:\temp\veeam-upgrade` once you're done.

### After the upgrade

Reboot the server before using Veeam. The script doesn't do this automatically. If it's a Cloud Connect server, don't forget to disable maintenance mode after the reboot!

If something goes wrong, the logs are in `C:\temp\veeam-upgrade`. I'd start with `upgrade.log`.

## Final thoughts

If you have multiple Veeam servers to upgrade, I hope this saves you some time! The script and documentation can be found on [VeeamHub](https://github.com/VeeamHub/powershell/tree/master/BR-UpgradeV13.2).

If you have questions or feedback regarding this script, feel free to [create an issue](https://github.com/VeeamHub/powershell/issues/new/choose) in GitHub.
