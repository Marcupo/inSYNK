/// <reference types="vite/client" />
/// <reference types="vite-plugin-pwa/client" />

interface Window {
  reportError?: (error: unknown) => void;
  __manifestFetchGuardInstalled?: boolean;
  elfsight?: {
    reload?: () => void;
  };
}
