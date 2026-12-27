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
| iPhone (new, as a web app) | [Open](https://okabidor.github.io/Ritual-Public-Version/) · [how to install](#install-on-an-iphone) |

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
- **Sync between your Android phone and PC** over your own Wi-Fi, encrypted. It's off until you pair them.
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

Ritual on an iPhone is a web app: you add it to your Home Screen from Safari, with no App Store or PC.

1. On the iPhone, open **<https://okabidor.github.io/Ritual-Public-Version/>** in Safari.
2. Tap **Share** (it may be under **⋯**), then **Add to Home Screen**, then **Add**.
3. Open Ritual from its new icon and add your rituals there, not in Safari: the two keep separate data.

After that it works without internet, and updates itself: a new version appears after you close and reopen it.

Good to know:

- **It can't send notifications.** Your check-ins wait in the app until you open it.
- There's no widget, and no sync with the PC.
- Deleting Ritual from the Home Screen can delete your rituals, so back them up in the app now and then.

## Sync your Android phone and PC (optional)

With both on the same Wi-Fi, open the page with **+** in each app and find **Sync**. On the PC, click
**Pair a phone**, then enter the address and code it shows on your phone. If Windows asks about
network access, allow it on private networks.

## Updates

On Windows and Android, install Ritual once and it then keeps itself up to date from this repository. Your habits and
answers are kept. Now and then, a change to the Android app itself needs a new APK: install it over
the old one, without uninstalling, to keep your data.

On an iPhone, the web app updates itself too: close it and open it again.

## Privacy

Your habits and answers are stored only on your devices, and travel only between your phone and PC
if you turn on sync. The only internet traffic is a regular check with GitHub for updates, which
sends none of your data.

## Problems and ideas

Use **Report a problem** in the app, or
[open an issue](https://github.com/OkabiDor/Ritual-Public-Version/issues/new). Issues are public, so
leave out anything private.
