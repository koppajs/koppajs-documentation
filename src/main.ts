import "./standalone.css";

import { Core, whenComponentTreeReady } from "@koppajs/koppajs-core";
import { KoppajsRouter } from "@koppajs/koppajs-router";

import { registerStandaloneShell } from "./components/standalone";
import {
  createDocumentationRoutes,
  installDocumentationRouteMap,
  normalizeRedirectedRouteUrl,
  registerDocumentation,
} from "./integration";

let routerStarted = false;

registerStandaloneShell();
registerDocumentation();
installDocumentationRouteMap();
Core();

bootRouter();

function bootRouter(): void {
  if (routerStarted) {
    return;
  }

  const outlet = document.querySelector<HTMLElement>("#app-outlet");

  if (!outlet) {
    window.requestAnimationFrame(bootRouter);
    return;
  }

  routerStarted = true;

  const router = new KoppajsRouter({
    routes: createDocumentationRoutes(),
    outlet,
    root: document,
    basePath: import.meta.env.BASE_URL,
    scrollBehavior: "auto",
    presentation: { waitUntilReady: whenComponentTreeReady },
  });

  router.init();
  normalizeRedirectedRouteUrl(router);
}
