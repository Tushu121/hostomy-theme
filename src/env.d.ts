/// <reference path="../.astro/types.d.ts" />
/// <reference types="astro/client" />

interface ImportMetaEnv {
  readonly PUBLIC_FORMSPREE_ID?: string;
  readonly PUBLIC_GA_ID?: string;
  readonly PUBLIC_CHAT_SCRIPT?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
