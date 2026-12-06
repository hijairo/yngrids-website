import { defineCloudflareConfig } from "@opennextjs/cloudflare";

// Static pages are served from Worker assets. Incremental cache stays on the
// adapter default so deploy does not require an R2 bucket.
export default defineCloudflareConfig();
