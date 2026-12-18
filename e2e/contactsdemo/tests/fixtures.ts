import { test as base } from 'e2e';

// Install the APK once per worker, then start each test from empty data.
export const test = base.extend<{ freshApp: void }, { installed: void }>({
  installed: [async ({ device }, use) => {
    // Remove any other build of the app first (on a fresh CI emulator there is none).
    if (await device.isAppInstalled()) await device.uninstallApp();
    await device.installApp();
    await use();
  }, { scope: 'worker', auto: true }],
  freshApp: [async ({ app }, use) => {
    await app.clearState();
    await use();
  }, { auto: true }],
});
export { expect } from 'e2e';
