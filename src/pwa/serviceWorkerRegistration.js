const DEFAULT_SERVICE_WORKER_URL = "/service-worker.js";

export function isServiceWorkerSupported(environment = globalThis) {
  return Boolean(environment?.navigator && "serviceWorker" in environment.navigator);
}

export function registerServiceWorker({
  serviceWorkerUrl = DEFAULT_SERVICE_WORKER_URL,
  environment = globalThis,
  onUpdateFound,
  onError,
} = {}) {
  if (!isServiceWorkerSupported(environment)) {
    return Promise.resolve({
      supported: false,
      registration: null,
    });
  }

  const registerPromise = environment.navigator.serviceWorker.register(serviceWorkerUrl);

  return registerPromise
    .then((registration) => {
      if (typeof onUpdateFound === "function") {
        registration.addEventListener?.("updatefound", () => onUpdateFound(registration));
      }

      return {
        supported: true,
        registration,
      };
    })
    .catch((error) => {
      if (typeof onError === "function") {
        onError(error);
      }

      return {
        supported: true,
        registration: null,
        error,
      };
    });
}
