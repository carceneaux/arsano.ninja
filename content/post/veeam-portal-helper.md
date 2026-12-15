---
title: "Veeam Portal Helper for VCFA"
description: "One-click access to the Veeam Service Provider Console from VMware Cloud Foundation Automation!"
date: 2026-12-15
draft: false
tags: ["veeam", "vspc", "vmware", "vcfa", "vcf", "9.1", "v9.1", "self-service", "sso", "python", "automation"]
categories: ["Post"]
slug: "veeam-portal-helper-vcfa"
---

**NOTE:** This is a community project hosted on VeeamHub, not an officially supported Veeam product.

If you've been around Veeam and VMware Cloud Director (VCD) for a while, you probably remember the [Veeam Plugin for VCD]({{< relref "post/introduction-veeam-plugin-for-vcd.md" >}}) I wrote. It gave tenants self-service backup & restore right inside the portal they already used every day. Later on, Veeam developed an official plugin that is still heavily used today.

As Broadcom is transitioning from VCD to VMware Cloud Foundation Automation (VCFA), self-service is once again a hot topic. Today, Veeam released [Veeam Service Provider Console 9.4](https://helpcenter.veeam.com/wn/vac/9.4/introduction.html) which added support for VCFA! The question now for service providers is: how can my tenants access their Veeam self-service capabilities?

I'm happy to announce that today I'm releasing **Veeam Portal Helper**, a VCFA 9.1 service that gives tenants one-click access to the **Veeam Service Provider Console (VSPC)**!

## What it does

The idea is super simple. Tenant users click **Data Protection** in the VCFA navbar, and VSPC opens in a new browser tab. Because VCFA and VSPC share the same identity provider, they're signed in without another prompt.

- **For tenants**
  - A **Data Protection** entry in the VCFA navbar (also under **Manage & Govern**)
  - VSPC opens in a new tab, signed in through the shared identity provider
  - An **Open Veeam Service Provider Console** button stays on the page in case the browser blocked the new tab
- **For providers**
  - A **Service configuration** page in the VCF Automation Provider Management UI
  - A **Default address** for all tenants, plus an optional per-organization **Login address** for tenants that bring their own identity provider
  - A **Service** switch per organization, plus **Enable all** / **Disable all**
  - Status counters showing which organizations are configured, not configured or disabled

Every organization starts **disabled**, so nobody sees anything until you decide they should.

## What it doesn't do

I want to be clear about this part because it's the reason the design is so lightweight. The service only decides **which address** each tenant opens. That's it!

- It never sees passwords or tokens. The VCFA token never leaves VCFA.
- It doesn't authenticate anyone or send anything to VSPC.
- It doesn't map users to VSPC companies. That stays in your identity provider and VSPC.
- VSPC decides what each user can see, exactly as it does when users open VSPC directly.

## Why a new tab?

My first thought was to show VSPC right inside VCFA. This is the method I used for my original VDC plugin. Then I went down the rabbit hole… 😊

VCFA 9.1 sends `Content-Security-Policy: frame-src 'self'` and `X-Frame-Options: SAMEORIGIN` on every portal page, so browsers refuse to frame VSPC. Even where framing works, most identity providers won't show their sign-in pages in a frame, and many browsers block the third-party cookies a prompt-free sign-in needs.

A new tab avoids all of that and is still pretty seamless.

## Requirements

- **VCFA 9.1.0.0**
  - Newer versions might work but have yet to be tested.
- A provider (**System** organization) administrator account
- VSPC reachable from tenant browsers over `https://`
- VCFA and VSPC using the **same identity provider**, with VSPC companies mapped to identity provider users or groups

**Note:** The package isn't signed, so VCFA flags it as unsigned during the install.

## Installing the service

Grab the `.tar` and its `.sha256` file from the [latest release](https://github.com/VeeamHub/veeam-service-for-vcfa/releases/latest). I HIGHLY recommend checking the download before installing it.

### Bash (macOS/Linux): Copy/Paste code below

- Verifies the package against its SHA-256 file. The output ends with `OK`.

```bash
shasum -a 256 -c veeam-portal-helper-0.1.0.0.38.tar.sha256
```

### PowerShell: Copy/Paste code below

- Same check on Windows. The output is `True`.

```powershell
(Get-FileHash .\veeam-portal-helper-0.1.0.0.38.tar -Algorithm SHA256).Hash -eq (Get-Content .\veeam-portal-helper-0.1.0.0.38.tar.sha256).Split(' ')[0]
```

### Provider Management UI

1. Sign in to `https://<vcfa-address>/provider` as a provider administrator.
2. Click **Service Management**, then the **Partner Services** tab.
3. Click **Upload**, select the `.tar` and click **Upload**, then **Finish**.
4. On the **Veeam Portal Helper** card, click **Install** and follow the wizard.
5. Wait until the service is **Healthy**, then refresh your browser.

## Configuring the service

After the install, **Data Protection** shows up in the Provider Management UI navbar. Open it to get to the **Service configuration** page.

**NOTE:** If you do not see it, make sure the service is **Healthy** and refresh your browser.

1. **Set the Default address.** Use your VSPC address (for example `https://vspc.example.com`) or your identity provider's launch address for VSPC, then click **Save**.
2. **Set Login addresses (optional)** for organizations whose company signs in through its own identity provider.
3. **Enable organizations** with each **Service** switch, or click **Enable all**. Switches take effect right away.

**Super Cool Highlight:** If you enter your identity provider's launch address instead of the VSPC address, users skip the **Sign In with SSO** button entirely. In Microsoft Entra ID, that's the **User access URL** on your VSPC enterprise application. It's possible to do this with most identity providers but the terminology will differ.

Behind the scenes, the settings live in VCFA as Runtime Defined Entities owned by the **System** organization. Each tenant can read only the default address and its own login address. It never learns which other customers exist, and it can't change anything. No tenant role needs to change either.

## Final thoughts

This project enables an easy method to provide continuity for current tenants already familiar with Veeam self-service. The hardest part is configuring SSO, if not in place already. The project also includes a **troubleshooting guide** that covers the usual suspects to help you get up and running quickly. Make sure to check it out if you encounter any issues.

The source, documentation and releases are all on [VeeamHub](https://github.com/VeeamHub/veeam-service-for-vcfa). If you have questions or feedback regarding this service, feel free to [create an issue](https://github.com/VeeamHub/veeam-service-for-vcfa/issues/new/choose) in GitHub.
