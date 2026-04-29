import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

import {
  isServiceWorkerSupported,
  registerServiceWorker,
} from "../src/pwa/serviceWorkerRegistration.js";

const serviceWorkerSource = readFileSync(
  new URL("../public/service-worker.js", import.meta.url),
  "utf8",
);
const mainSource = readFileSync(new URL("../src/main.js", import.meta.url), "utf8");

test("service worker precaches the application shell and gameplay assets", () => {
  assert.match(serviceWorkerSource, /const CACHE_NAME = "pwa-tic-tac-toe-v1"/);
  assert.match(serviceWorkerSource, /"\/index\.html"/);
  assert.match(serviceWorkerSource, /"\/src\/main\.js"/);
  assert.match(serviceWorkerSource, /"\/src\/styles\.css"/);
  assert.match(serviceWorkerSource, /"\/manifest\.webmanifest"/);
  assert.match(serviceWorkerSource, /"\/icons\/icon-192\.svg"/);
  assert.match(serviceWorkerSource, /"\/icons\/icon-512\.svg"/);
  assert.match(serviceWorkerSource, /cache\.addAll\(APP_SHELL_ASSETS\)/);
});

test("service worker serves app navigation from cache when offline", () => {
  assert.match(serviceWorkerSource, /event\.request\.mode === "navigate"/);
  assert.match(serviceWorkerSource, /fetch\(event\.request\)\.catch\(\(\) => caches\.match\("\/index\.html"\)\)/);
});

test("service worker caches same-origin GET asset requests", () => {
  assert.match(serviceWorkerSource, /event\.request\.method !== "GET"/);
  assert.match(serviceWorkerSource, /requestUrl\.origin !== self\.location\.origin/);
  assert.match(serviceWorkerSource, /caches\.match\(event\.request\)/);
  assert.match(serviceWorkerSource, /cache\.put\(event\.request, responseToCache\)/);
});

test("service worker registration handles supported and unsupported browsers", async () => {
  assert.equal(isServiceWorkerSupported({ navigator: {} }), false);

  let registeredUrl = "";
  const environment = {
    navigator: {
      serviceWorker: {
        register(url) {
          registeredUrl = url;
          return Promise.resolve({
            addEventListener() {},
          });
        },
      },
    },
  };

  const result = await registerServiceWorker({ environment });

  assert.equal(result.supported, true);
  assert.equal(registeredUrl, "/service-worker.js");
});

test("main app registers the service worker after startup", () => {
  assert.match(mainSource, /import \{ registerServiceWorker \} from "\.\/pwa\/serviceWorkerRegistration\.js";/);
  assert.match(mainSource, /registerServiceWorker\(\);/);
});
