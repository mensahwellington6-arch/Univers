import { createClient } from "@nhost/nhost-js";

const subdomain = import.meta.env.VITE_NHOST_SUBDOMAIN;
const region = import.meta.env.VITE_NHOST_REGION;

if (!subdomain || !region) {
  throw new Error("UNIVERSE backend configuration is missing. Check your .env file.");
}

export const nhost = createClient({ subdomain, region });
