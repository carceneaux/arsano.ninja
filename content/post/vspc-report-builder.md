---
title: "Report Builder for VSPC"
description: "Build, schedule, and email your own Veeam Service Provider Console reports!"
date: 2026-12-27
draft: false
tags: ["veeam", "vspc", "veeam service provider console", "plugin", "report builder", "reporting", "rest api", "veeamhub", "service provider", "automation"]
categories: ["Post"]
---

**NOTE:** This is a community project hosted on VeeamHub, not an officially supported Veeam product.

One of the first scripts I wrote after joining Veeam produced a license usage report. Years later, [I rewrote it](https://github.com/VeeamHub/powershell/tree/master/VSPC-UsageReport) to use the Veeam Service Provider Console (VSPC) REST API. More reporting scripts followed, covering [storage usage](https://github.com/VeeamHub/powershell/tree/master/VSPC-StorageReport) and [VMware Cloud Director backups](https://community.veeam.com/yara-and-script-library-67/new-improved-veeam-usage-report-for-vmware-cloud-director-6319).

I may have a thing for reports... 😊

Those scripts work well, but each one answers a specific question. Need different data? You're back to writing code against the API. What if you could just pick the data you want from a list?

I'm happy to announce the release of **Report Builder**, a VSPC plugin that lets you build custom reports without writing a single line of code!

## What it does

- Builds reports from any of **547** VSPC REST API metrics, in the order you choose
- Covers all organizations or only the companies and resellers you select
- Runs on demand or on a schedule (hourly, daily, weekly, or monthly) in any time zone
- Outputs to CSV or JSON
- Emails the report after each scheduled run, or whenever you send it manually
- Keeps a history of each run with its status, log, and output

If you're wondering about charts and PDFs, that's not what this is for. Report Builder gets you the *data*, ready to open in Excel or feed into another tool.

## Start with a template

547 metrics is a lot to scroll through, so I included 12 built-in templates to get you started:

- **Daily operations**
  - Daily Health Check
  - Backup Job Inventory
  - Protection & Restore Points
- **Billing and capacity**
  - Cloud Connect Tenant Usage
  - Company Service Usage
  - Reseller Overview
  - Monthly License Usage
- **Infrastructure and coverage**
  - Infrastructure Inventory
  - Microsoft 365 Protection
  - Endpoint Agent Coverage
  - Public Cloud Protection
- **Security**
  - Access & Security Audit

The built-in templates are read-only, but you can copy one to **My Templates** and make it your own. You can also save any report as a template, then export it to share with others.

## Requirements

- Veeam Service Provider Console [CHRIS: which version(s)? The Plugin Manager post says 9.4.]
- An account with the **Portal Administrator** role
- An SMTP server, if you want to email reports

## Installing Report Builder

The easiest method is to use [Plugin Manager]({{< relref "post/vspc-plugin-manager.md" >}}). Find **Report Builder** in the list and click **Install**. That's it!

Prefer to install it by hand?

1. Download `ReportBuilder.<version>.nupkg` from the [latest release](https://github.com/VeeamHub/vspc-report-builder/releases/latest).
2. In VSPC, go to **Configuration** > **Catalog** and click **Upload Custom Plugin**.
3. Select the `.nupkg` file and upload it.
4. Wait about 10 seconds, then refresh your browser until the plugin shows a status of `Configured`.
5. Click the **Report Builder** box to open it.

## Building your first report

On the **Reports** page, click **New** and follow the wizard:

1. **Name:** Give the report a name and description.
2. **Companies:** Choose all organizations, or select specific companies and resellers.
3. **Metrics:** Select your metrics and put them in order.
4. **Output:** Pick CSV or JSON and how many generated reports to keep.
5. **Schedule:** Choose when it runs, or leave this off to run it manually.
6. **Email:** Add recipients if you'd like it emailed after each scheduled run.
7. **Summary:** Review your settings and click **Finish**.

Then select your report and click **Run Now** to see the results.

[CHRIS: a screenshot of the Metrics step or the Reports page would fit well here.]

### Setting up email

By default, Report Builder uses the SMTP server you've already configured in VSPC. VSPC doesn't share its SMTP password with plugins, though. If your server requires a sign-in, enter the password on the **Settings** page.

**Note:** If VSPC signs in to your SMTP server with OAuth 2.0, you'll need to configure a different SMTP server in **Settings** as Report Builder doesn't support OAuth yet.

## Final thoughts

If you'd rather work with the VSPC REST API in code, the scripts I mentioned earlier are still a great reference. For everything else, I hope Report Builder saves you some time!

The source code and [user guide](https://github.com/VeeamHub/vspc-report-builder/blob/main/docs/user-guide.md) are on [VeeamHub](https://github.com/VeeamHub/vspc-report-builder). If you have questions, feedback, or an idea for a new template, feel free to [create an issue](https://github.com/VeeamHub/vspc-report-builder/issues/new/choose) in GitHub.
