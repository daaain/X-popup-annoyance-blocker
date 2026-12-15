# Chrome Web Store listing

Text to paste into the developer dashboard
(https://chrome.google.com/webstore/devconsole). The dashboard has no
upload for these, unlike `amo/metadata.json` for addons.mozilla.org, so
keep this file in step with that one by hand.

The summary shown under the name comes from `description` in
`extension/manifest.json` (132 characters at most).

## Package

Upload the zip from `npm run build` (`dist/popup_annoyance_blocker_for_x-<version>.zip`).
Chrome writes a `_metadata/` folder into `extension/` when you load it
unpacked; the store rejects packages containing it, so the build leaves it
out (`webExt.ignoreFiles` in `package.json`).

## Store listing tab

**Description** (plain text, the store doesn't render Markdown):

```text
Reading x.com without an account means fighting a wall of popups: "Continue to X", "Scan to get the app", surprise log-in dialogs and, on phones, "Get the full app experience". Hiding them with an element-hiding filter leaves the page frozen, because X also locks scrolling. This extension dismisses them properly and keeps the page scrollable.

WHAT IT REMOVES

• The "Continue to X" wall at the bottom of profiles and posts.
• The "Scan to get the app" QR code popup.
• Log-in and sign-up dialogs that open on their own, or when X takes over a click on a post, Like or Follow.
• The "Don't miss what's happening" popup shown instead of the post you clicked. The post opens instead.
• The "Log in or sign up for X" box in the sidebar, and the Google one-tap sign-in overlay.
• Cookie banners, by choosing "Refuse non-essential cookies" where offered.

WHAT IT FIXES

• Photos in posts open full size on the page instead of reloading the post. Posts with several photos can be swiped or paged with the arrows, and Back closes the photo.
• The video player's full screen button works instead of reloading the post.

WHAT IT LEAVES ALONE

If you click "Log in" or "Sign up" yourself, that dialog stays open, so you can still log in. For actions that need an account, such as Like, a small notice explains why nothing happened.

PRIVACY

It only runs on x.com and twitter.com, collects no data and sends nothing to the developer or anyone else. The only thing it fetches itself is the full-size version of a photo you open, from X's own image server. It needs access to those sites to rewrite app-store redirect links back to normal x.com links.

Also available for Firefox on desktop and Android. Open source under the Apache 2.0 licence: github.com/daaain/X-popup-annoyance-blocker

This extension is not made, endorsed or supported by X Corp.
```

**Category:** Make Chrome Yours › Privacy & Security

**Language:** English (UK)

**Store icon:** `extension/icons/icon-128.png`

**Screenshots:** `amo/screenshots/before.png`, then `after.png` (1280x800
without transparency, as the store requires).

**Homepage URL:** https://github.com/daaain/X-popup-annoyance-blocker

**Support URL:** https://github.com/daaain/X-popup-annoyance-blocker/issues

## Privacy tab

**Single purpose:**

```text
Removes the sign-up, log-in and install-the-app popups that x.com shows to logged-out visitors, and keeps the page scrollable.
```

**declarativeNetRequestWithHostAccess justification:**

```text
On phones, x.com sends tweet links through m.x.com / m.twitter.com with a launch_app_store parameter, which opens the app store instead of the post. Three static redirect rules (rules.json) send those links back to the same page on x.com or twitter.com, without the app-store parameters. The rules only apply to x.com and twitter.com, and nothing else is redirected or blocked.
```

**Host permission justification:**

```text
The extension only runs on x.com and twitter.com (and their subdomains). Its content script dismisses the sign-up, log-in and install-the-app popups those sites show and makes the page scroll again, and the host access lets its redirect rules turn app-store links on those sites back into normal post links. It only changes how these pages behave, and collects or sends no data. The only request it makes itself is for the full-size version of a photo the user opens, from X's image server (pbs.twimg.com).
```

**Remote code:** No, I am not using remote code.

**Data usage:** tick none of the data types, and tick all three
certifications.

**Privacy policy URL:**
https://github.com/daaain/X-popup-annoyance-blocker/blob/main/PRIVACY.md
