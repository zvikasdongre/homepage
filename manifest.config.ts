import { defineManifest } from "@crxjs/vite-plugin";
import pkg from "./package.json";

export default defineManifest({
    manifest_version: 3,
    name: "Home Page",
    description: "Simple new tab with a clock.",
    version: pkg.version,
    icons: {
        48: "public/logo.svg",
    },
    chrome_url_overrides: {
        newtab: "index.html",
    },
});
