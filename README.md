# Rakshak-Net

Build a clean, dark-mode emergency response web application called "Rakshak-Net: Rural Golden-Hour Rescue System" with a top navigation bar switching between 3 views: "1. Rider Mobile App", "2. Local First-Responder Alert", and "3. 108 Trauma Dispatch".
On the "1. Rider Mobile App" view, display a sleek mobile-phone frame in the center next to a "Crash Physics Control Panel" on the left.
In the Control Panel, add:
1. A slider for "Vehicle Speed before impact (km/h)" from 0 to 120 (default 75).
2. A slider for "Impact G-Force (G)" from 1.0 to 10.0 (default 6.5).
3. A toggle switch for "Mobile Internet (4G/5G)" vs "Offline / No Signal Mode".
4. A dropdown for "Rider Blood Group" (O+, O-, A+, B+, AB+).
5. Two action buttons: "Simulate Crash Impact" (red) and "Simulate Phone Destroyed / Cloud Heartbeat Lost" (orange).
Inside the mobile-phone frame:
• In normal state: Show "Monitoring Active — Highway Mode", current speed, GPS coordinates (NH-65, Choutuppal Stretch, Telangana), and a digital Emergency Medical ID card.
• When "Simulate Crash Impact" is clicked (and G-Force > 4.0 and Speed > 40): Switch the phone screen to a flashing red emergency countdown from 15 seconds to 0 with a loud visual pulse, a large green "I AM OKAY (CANCEL)" button, and a simulated microphone indicator saying "Listening for voice cancel...".
• When the 15-second timer hits 0 (or immediately if "Simulate Phone Destroyed" is clicked): Show "SOS DISPATCHED AUTONOMOUSLY" and display the exact compressed 160-character offline SMS packet generated (e.g., SOS|NH65|17.25N,78.89E|G:6.5|SPD:75|BG:O+|MODE:OFFLINE_SMS).

This project was built with [Lovable](https://lovable.dev).

**Live app**: https://golden-hour-rider-rescue.lovable.app

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/0f3f5c5c-f75c-45f7-aef7-fa107a47f2cb).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```
