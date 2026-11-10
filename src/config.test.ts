import { afterEach, describe, expect, it, vi } from 'vitest';

describe('config', () => {
  afterEach(() => {
    delete window.__APP_CONFIG__;
    vi.resetModules();
  });

  it('prefers the runtime configuration served by /config.js', async () => {
    window.__APP_CONFIG__ = {
      apiBaseUrl: 'https://api.example.test',
      docsBaseUrl: 'https://docs.example.test',
      githubBaseUrl: 'https://github.com/example/repo',
    };

    const config = await import('./config');

    expect(config.apiBaseUrl).toBe('https://api.example.test');
    expect(config.docsBaseUrl).toBe('https://docs.example.test');
    expect(config.githubBaseUrl).toBe('https://github.com/example/repo');
  });

  it('falls back to build-time values when runtime values are empty', async () => {
    window.__APP_CONFIG__ = { apiBaseUrl: '', docsBaseUrl: '', githubBaseUrl: '' };

    const config = await import('./config');

    expect(config.apiBaseUrl).toBe(import.meta.env.VITE_API_BASE_URL ?? 'http://localhost:8080');
    expect(config.docsBaseUrl).toBe(import.meta.env.VITE_DOCS_BASE_URL ?? 'http://localhost:8000');
  });
});
