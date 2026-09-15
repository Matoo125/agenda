import { sites } from '@openai/sites-vite-plugin';
import tailwindcss from '@tailwindcss/postcss';
import vinext from 'vinext';
import { defineConfig } from 'vite';
import hostingConfig from './.openai/hosting.json';

const SITE_CREATOR_PLACEHOLDER_DATABASE_ID =
  '00000000-0000-4000-8000-000000000000';

const { d1, r2 } = hostingConfig;

// macOS Seatbelt blocks FSEvents, so Codex previews need polling for HMR.
const isCodexSeatbeltSandbox = process.env.CODEX_SANDBOX === 'seatbelt';

const localBindingConfig = {
  main: 'vinext/server/fetch-handler',
  compatibility_flags: ['nodejs_compat'],
  d1_databases: d1
    ? [
        {
          binding: d1,
          database_name: 'site-creator-d1',
          database_id: SITE_CREATOR_PLACEHOLDER_DATABASE_ID,
        },
      ]
    : [],
  r2_buckets: r2
    ? [
        {
          binding: r2,
          bucket_name: 'site-creator-r2',
        },
      ]
    : [],
};

// Real production bindings for the standalone Cloudflare Workers deployment
// (agendaflourishing.com), kept in sync with the root wrangler.jsonc.
const prodBindingConfig = {
  ...localBindingConfig,
  name: 'agenda-flourishing',
  account_id: '80815366442427d8117dae6a7cbddd6c',
  workers_dev: false,
  observability: { enabled: true },
  d1_databases: [
    {
      binding: d1 ?? 'DB',
      database_name: 'agenda-flourishing-db',
      database_id: 'ec62629c-bc47-48a8-8a1d-8ddb7d3381ba',
    },
  ],
  routes: [
    { pattern: 'agendaflourishing.com', custom_domain: true },
    { pattern: 'www.agendaflourishing.com', custom_domain: true },
  ],
};

export default defineConfig(async ({ command }) => {
  // Keep Wrangler and Miniflare state project-local. These are non-secret tool
  // settings; application environment belongs in ignored `.env*` files.
  process.env.WRANGLER_WRITE_LOGS ??= 'false';
  process.env.WRANGLER_LOG_PATH ??= '.wrangler/logs';
  process.env.MINIFLARE_REGISTRY_PATH ??= '.wrangler/registry';

  // Wrangler snapshots its log path while the Cloudflare plugin is imported.
  const { cloudflare } = await import('@cloudflare/vite-plugin');

  // Local dev/preview keeps using the placeholder D1 binding (real bindings
  // aren't needed for local Miniflare emulation). Production builds use the
  // real bindings so `wrangler deploy` ships the actual production config.
  const cloudflareConfig = command === 'build' ? prodBindingConfig : localBindingConfig;

  return {
    css: { postcss: { plugins: [tailwindcss()] } },
    server: isCodexSeatbeltSandbox
      ? { watch: { useFsEvents: false, usePolling: true } }
      : undefined,
    plugins: [
      vinext(),
      sites(),
      cloudflare({
        viteEnvironment: { name: 'rsc', childEnvironments: ['ssr'] },
        config: cloudflareConfig,
      }),
    ],
  };
});
