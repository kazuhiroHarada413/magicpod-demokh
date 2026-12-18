import { test as base } from 'e2e';

// Install the APK once per worker, then start each test from empty data.
export const test = base.extend<{ freshApp: void }, { installed: void }>({
  installed: [async ({ device }, use) => {
    await device.installApp(undefined, { reinstall: true });
    await use();
  }, { scope: 'worker', auto: true }],
  freshApp: [async ({ app }, use) => {
    await app.clearState();
    await use();
  }, { auto: true }],
});
export { expect } from 'e2e';
