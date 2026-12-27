# Ritual

**A private, local-first habit tracker for Windows, Android and iPhone.**

You write your own check-in questions, such as *"How many pages did you read today?"* or
*"Did you work out?"*, and pick when each one should be asked. At that time, Ritual sends a
notification with the question. Your answers build a weekly picture of the habits you're
actually keeping.

There's no account and no server: your habits and answers stay on your own devices.

| Platform | Status |
| --- | --- |
| Windows | [Download](https://github.com/OkabiDor/Ritual-Public-Version/releases/tag/desktop) · [how to install](#install-on-a-windows-pc) |
| Android 6.0 or newer | [Download](https://github.com/OkabiDor/Ritual-Public-Version/releases/tag/android) · [how to install](#install-on-an-android-phone) |
| iPhone with iOS 17 or newer (new, needs a Windows PC to install) | [Download](https://github.com/OkabiDor/Ritual-Public-Version/releases/tag/iphone) · [how to install](#install-on-an-iphone) |

## What it does

- **Your own questions, on your schedule.** Each habit has a time, and repeats on the days you
  choose or is asked once.
- **Three kinds of answers, each with a goal.** Yes/No, a number with a target ("at least 20" or
  "at most 2"), or free text.
- **Check-in notifications.** On Android you can answer Yes/No questions straight from the notification.
- **Weekly progress** for every habit at a glance.
- **A home-screen widget** on Android, with today's habits and the week so far.
- **Runs in the background on Windows.** It stays in the system tray after you close the window, so
  check-ins still arrive.
- **Sync between your phone and PC** over your own Wi-Fi, encrypted. It's off until you pair them.
- **Backup, restore and CSV export** of your habits and answers.

## Install on a Windows PC

1. Open the [desktop release](https://github.com/OkabiDor/Ritual-Public-Version/releases/tag/desktop).
2. Under **Assets**, download the `Ritual-Setup-….exe` file with the highest number. You don't need
   the other files.
3. Run it and follow the steps. If Windows says **"Windows protected your PC"**, click
   **More info**, then **Run anyway**. This appears because the installer isn't signed.
4. Open Ritual from the desktop or the Start menu.

Closing the window keeps Ritual running in the tray, by the clock. Right-click its icon there to
start it with Windows or to quit.

## Install on an Android phone

1. On your phone, open the
   [Android release](https://github.com/OkabiDor/Ritual-Public-Version/releases/tag/android).
2. Under **Assets**, download the `Ritual-….apk` file.
3. Open the downloaded file. If Android asks, allow your browser or files app to install apps,
   then go back and tap **Install**. Android may also warn you that the app doesn't come from
   Google Play.
4. Open Ritual and allow notifications, so check-ins can reach you.
5. To add the widget, long-press your home screen, tap **Widgets**, and choose **Ritual**.

If check-ins arrive late, set Ritual's battery usage to **Unrestricted** in Android's app settings.
Some phones stop background apps to save battery.

## Install on an iPhone

Ritual isn't in the App Store. You install it from a Windows PC with [AltServer](https://altstore.io), a
free tool that signs the app with your own Apple ID: iPhones only open signed apps, so tapping the
downloaded file isn't enough. You need an iPhone with iOS 17 or later, its cable, and an Apple ID (a free one works).

Good to know first:

- **With a free Apple ID, the app stops opening after 7 days unless it's refreshed.** AltStore does that
  over Wi-Fi while AltServer runs on your PC. Refreshing keeps your rituals.
- With a paid [Apple Developer](https://developer.apple.com/programs/) membership on that Apple ID, it lasts a year
  instead of 7 days. You don't need one to use Ritual.
- A free Apple ID allows 3 apps installed this way at a time, and AltStore is one of them.
- Ritual doesn't update itself on an iPhone (see *Update* below).
- It's new on iPhones and has been tested only in a simulator so far.

### 1. Set up AltServer (once)

On the PC:

1. Install [iTunes from the Microsoft Store](https://apps.microsoft.com/detail/9pb2mz1zmb1s). AltServer
   uses it to talk to the iPhone.
2. Download [AltServer](https://cdn.altstore.io/file/altstore/altinstaller.zip), extract the zip and run `Setup.exe`.
3. Search for **AltServer** in the Start menu, right-click it and choose **Run as administrator**. If
   Windows asks about network access, allow **private networks**. AltServer has no window, only an icon
   near the clock, possibly behind the **^** arrow.
4. Connect the iPhone with the cable, unlock it, and tap **Trust** if it asks.
5. Open iTunes and sign in with your Apple ID. On your iPhone's page, turn on **Sync with this iPhone over
   Wi-Fi** and click **Apply**.
6. Click the AltServer icon, then **Install AltStore**, and pick your iPhone. Enter your Apple ID and
   password; AltStore says they're sent only to Apple.
7. Wait for the notification that AltStore was installed. If it isn't on the Home Screen, restart the iPhone.

On the iPhone:

8. In **Settings → General → VPN & Device Management**, tap your Apple ID, then **Trust**.
9. In **Settings → Privacy & Security → Developer Mode**, turn it on. The iPhone restarts and asks you to confirm.

### 2. Install Ritual

Keep AltServer running, with the PC and the iPhone on the same Wi-Fi or connected by the cable.

1. On the iPhone, open the
   [iPhone release](https://github.com/OkabiDor/Ritual-Public-Version/releases/tag/iphone) in Safari. Under
   **Assets**, download the `Ritual-….ipa` file.
2. Open AltStore, go to **My Apps**, tap **+** and choose the file. If AltStore asks for your Apple ID,
   use the same one as before.
3. Open Ritual and allow notifications, so check-ins can reach you.
4. To add the widget, long-press the Home Screen, open the list of widgets, and choose **Ritual**.

### 3. Keep it running

- **Refresh:** leave AltServer running on the PC, and AltStore tries to refresh Ritual in the background.
  To do it yourself, open **My Apps** in AltStore and tap **Refresh All**.
- **Update:** download the newer `.ipa` and install it in AltStore the same way, over the old one. Don't
  delete Ritual first: that deletes your rituals.

If something goes wrong, see AltStore's [Windows guide](https://faq.altstore.io/altstore-classic/how-to-install-altstore-windows)
and [troubleshooting guide](https://faq.altstore.io/altstore-classic/troubleshooting-guide).

## Sync your phone and PC (optional)

With both on the same Wi-Fi, open the page with **+** in each app and find **Sync**. On the PC, click
**Pair a phone**, then enter the address and code it shows on your phone. If Windows asks about
network access, allow it on private networks.

## Updates

On Windows and Android, install Ritual once and it then keeps itself up to date from this repository. Your habits and
answers are kept. Now and then, a change to the Android app itself needs a new APK: install it over
the old one, without uninstalling, to keep your data.

On an iPhone, you install updates yourself: see [Keep it running](#3-keep-it-running).

## Privacy

Your habits and answers are stored only on your devices, and travel only between your phone and PC
if you turn on sync. The only internet traffic is a regular check with GitHub for updates, which
sends none of your data.

## Problems and ideas

Use **Report a problem** in the app, or
[open an issue](https://github.com/OkabiDor/Ritual-Public-Version/issues/new). Issues are public, so
leave out anything private.
