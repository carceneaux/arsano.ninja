---
title: "Plugin Manager for VSPC"
description: "A one-stop shop for Veeam Service Provider Console plugins!"
date: 2026-12-24
draft: false
tags: ["veeam", "vspc", "veeam service provider console", "plugin", "plugin manager", "veeamhub", "service provider", "github", "automation", "community"]
categories: ["Post"]
---

**NOTE:** This is a community project hosted on VeeamHub, not an officially supported Veeam product. The same goes for the plugins in its catalog.

Did you know that you can add your own plugins to the Veeam Service Provider Console (VSPC)? [Custom plugins](https://helpcenter.veeam.com/docs/vac/provider_admin/integration_custom.html) let you tailor the portal to your business, and they show up right alongside the integrations that Veeam provides.

Back in September, I created a repository on VeeamHub to give community plugins a central home. The idea was simple: put every plugin in one place. That covers *finding* a plugin, but you still have to download the package, upload it to VSPC, and then remember to check back for new versions. Multiply that by a handful of plugins and it gets old pretty quickly...

As such, I quickly realized the initial design of the GitHub repository was not ideal so I started over. I'm happy to announce the release of **Plugin Manager**, a VSPC plugin that installs, updates, and removes other VSPC plugins! Yes, it's a plugin for your plugins. 😊

## What it does

- Lists every plugin in the catalog with its author, the version you have installed, and the newest release
- Installs, updates, or removes a plugin without leaving VSPC
- Lets you choose who gets a new plugin: all organizations, or only the provider until you grant access
- Shows release notes and lets you install any of a plugin's last 20 releases, including an older one if you need to roll back
- Checks for updates every 12 hours and notifies Portal Administrators in VSPC (the bell icon)
- Updates itself

## What's in the catalog

Here's what you can install today:

- **[Autodeploy for VSPC](https://github.com/BaptisteTellier/autodeploy-vspc)** by Baptiste Tellier
  - Build, deploy, and manage Veeam Software Appliances for your tenants
  - Requires VSPC 9.4 or later
- **[Autotask PSA](https://github.com/jolson-veeam/vspc-autotask-plugin)** by Jared Olson
  - Map companies, bill measured usage to Autotask contracts, and open/close tickets from VSPC alarms
  - Requires VSPC 9.2 or later
- **[Report Builder](https://github.com/VeeamHub/vspc-report-builder)** by yours truly
  - Build custom reports using VSPC REST API data

Kudos to Baptiste and Jared for getting their plugins into the catalog within days of the release!

## Is it safe to install plugins this way?

This is a fair question as you're adding code to the server that manages your customers' backups. Before a package ever reaches VSPC, Plugin Manager verifies that:

- Its SHA-256 checksum matches the one GitHub publishes
- Its package ID, plugin ID, and version match the catalog and the release
- It's signed with a certificate the catalog lists for that specific plugin
- Its port isn't already in use by another program on the server

The signature check is the important one. Even if someone managed to publish a rogue release in a plugin author's repository, it wouldn't install without the author's certificate.

**Note:** These checks prove a package came from its author. They're not a code review, so I still recommend looking over a plugin's repository before you install it.

## Requirements

- Veeam Service Provider Console 9.4
- An account with the **Portal Administrator** role
- Outbound HTTPS access from the VSPC server to:
  - `github.com`
  - `api.github.com`
  - `raw.githubusercontent.com`
  - `*.githubusercontent.com`

## Installing Plugin Manager

You only need to upload this one by hand. Everything else in the catalog is just a click away!

1. Download `PluginManager.<version>.nupkg` from the [latest release](https://github.com/VeeamHub/veeam-custom-plugins/releases/latest).
2. In VSPC, go to **Configuration** > **Catalog** and click **Upload Custom Plugin**.
3. Select the `.nupkg` file and upload it.
4. Wait about 10 seconds, then refresh your browser until the plugin shows a status of `Configured`.
5. Click the **Plugin Manager** box to open it.

That's it! From here, pick a plugin from the list and click **Install**.

![Screenshot of the Plugin Manager]({{< siteurl >}}images/plugin-manager-screenshot.png)

**Super Cool Highlight:** You can point Plugin Manager at your own catalog in **Settings**. Copy the catalog file to a repository of your own, list your in-house plugins, and you have a custom catalog. Add a read-only GitHub token and it works with private repositories too.

## Add your plugin to the catalog

Have you built a VSPC plugin? I'd love to see it in the catalog! Your plugin stays in your own GitHub repository, and you open a pull request to have it listed. After that, new versions show up in Plugin Manager as soon as you release them on GitHub. No further catalog changes needed!

The [publishing guide](https://github.com/VeeamHub/veeam-custom-plugins/blob/main/docs/PUBLISHING.md) walks you through it. If you're starting from scratch, begin with [Veeam's plugin template](https://www.veeam.com/download_add_packs/availability-console/kb4311/).

## Final thoughts

The source code and [user guide](https://github.com/VeeamHub/veeam-custom-plugins/blob/main/docs/USER_GUIDE.md) are on [VeeamHub](https://github.com/VeeamHub/veeam-custom-plugins). If you have questions, feedback, or an idea for a plugin, feel free to [create an issue](https://github.com/VeeamHub/veeam-custom-plugins/issues/new/choose) in GitHub.
