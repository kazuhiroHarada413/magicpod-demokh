import type { E2EConfig } from 'e2e';
import { mobile } from '@e2e-dev/mobile';
import { claudeCode } from '@e2e-dev/acp';

const android = mobile({ platform: 'android' });

export default {
  // Part of the replay cache key. Keep it fixed so the recordings in .e2e/cache
  // still replay if the package is renamed.
  projectId: 'e2e-contacts-demo',
  targets: [
    {
      name: 'android',
      engine: android,
      app: {
        bundleId: 'com.example.contactsdemo',
        appPath: './app/contacts-demo-original.apk',
      },
    },
  ],
  workers: 1,
  agents: {
    default: {
      // AI steps run on Claude Code with its own login (`claude` CLI).
      // ANTHROPIC_API_KEY is blanked so an API key is never used.
      executor: claudeCode({ model: 'sonnet', env: { ANTHROPIC_API_KEY: '' } }),
    },
  },
} satisfies E2EConfig;
