import { defineCloudflareConfig } from "@opennextjs/cloudflare";

// Sistema 100% dinâmico (renderização por requisição): não precisa de cache incremental.
export default defineCloudflareConfig({});
