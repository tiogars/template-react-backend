/// <reference types="vite/client" />

interface Window {
  /** Runtime configuration served by /config.js; empty values fall back to build-time settings. */
  __APP_CONFIG__?: {
    apiBaseUrl?: string;
    docsBaseUrl?: string;
    githubBaseUrl?: string;
  };
}
