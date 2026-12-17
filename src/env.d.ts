/// <reference path="../.astro/types.d.ts" />
/// <reference types="astro/client" />

declare module "@fontsource/fira-sans";

interface ImportMetaEnv {
    readonly REDIS_URI: string;
    readonly SITE_URI: string;
    // more env variables...
}

interface ImportMeta {
    readonly env: ImportMetaEnv;
}
