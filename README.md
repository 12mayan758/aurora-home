# Aurora Home

An open source home screen for Android phones, Android TV, and Google TV. Aurora Home gives your device a calmer, app-first interface with a featured area, a favorites row, and a complete app library. It is free software and contains no ads, analytics, or account requirement.

Aurora Home is an Android launcher app, not a replacement operating system. Android TV and Google TV devices vary: some let you choose a third-party Home app, while others keep the manufacturer launcher in control. Installation does not root, unlock, or modify firmware.

## Current status

This repository is an early, buildable launcher foundation. It discovers installed apps, supports D-pad and touch navigation, and adapts its app grid to the screen size. A richer content layer, favorites editing, and device-tested setup guides are future work.

## Build

Requirements: JDK 17 and Android SDK platform 35.

```powershell
.
gradlew.bat assembleDebug
```

The APK is created at `app/build/outputs/apk/debug/app-debug.apk`. Install it with Android Studio or `adb install -r app/build/outputs/apk/debug/app-debug.apk`.

## Customization catalog website

The same repo contains a single-file Cloudflare Worker site in [`worker.js`](worker.js). It serves a searchable catalog of original themes, layout and accessibility settings, and optional add-on ideas. Each card includes a complete prompt that can be copied into an AI coding assistant with this repository open. The Worker serves the catalog at `/api/catalog`; it does not run AI prompts or connect to a TV.

The catalog structure takes inspiration from [CleanYourTV's themes, settings, and add-ons index](https://cleanyour.tv/addons), while using Aurora-specific names, descriptions, and prompts.

Requirements: Node.js supported by Wrangler and npm. From this folder:

```powershell
npm install
npm run dev
```

Open the local URL Wrangler prints. To publish to your own authenticated Cloudflare account, run `npm run deploy`. Review the account and Worker name before deploying. A dry run is available with `npm run deploy:dry-run`.

The site is static apart from the read-only catalog endpoint. It has no AI binding, database, analytics code, user accounts, or prompt-submission endpoint.

## Set as Home

If your device offers a Home app selector, choose **Aurora Home** there and confirm the prompt. The setting and availability vary by manufacturer and Android version. If the selector is absent, Aurora Home can still be opened from the app list, but it cannot take over the Home button on that device. Keep the stock launcher enabled so you can return to it.

## Project principles

- Use only apps already installed on the device; Aurora Home does not provide streaming content.
- Work with a TV remote, game controller, keyboard, or touchscreen.
- Keep the launcher lightweight and offline.
- Use original visuals and names; Aurora Home is an independent project and is not affiliated with Apple or Google.

## Contributing

Issues and pull requests are welcome. Please include the device model and Android version for launcher behavior reports. Do not include account details, serial numbers, network names, or other personal device information.

## License

MIT. See [LICENSE](LICENSE).
