# Fresh v2 + Motion

this repo is a repro for an issue with Fresh v2 and Motion.

1. clone repo
1. `deno install`
1. `deno run dev`
1. open `http://localhost:5173`
1. observe error in terminal:

```
6:21:22 PM [vite] (client) Pre-transform error: Cannot bundle built-in module "node:module" imported from "node_modules/.deno/framer-motion@12.23.12/node_modules/framer-motion/dist/es/render/dom/utils/filter-props.mjs". Consider disabling environments.client.noExternal or remove the built-in dependency.
  Plugin: vite:import-analysis
  File: fresh-motion-issue-repro/node_modules/.deno/framer-motion@12.23.12/node_modules/framer-motion/dist/es/render/dom/utils/filter-props.mjs:1:26
  1  |  import{createRequire}from"node:module";const require=createRequire(import.meta.url);import{isValidMotionProp}from'../...
     |                            ^
  2  |  shouldForward=key=>key.startsWith("on")?!isValidMotionProp(key):isValidProp(key);}/**
  3  |   * Emotion and Styled Components both allow users to pass through arbitrary props to their components
6:21:22 PM [vite] (client) Pre-transform error: Cannot bundle built-in module "node:module" imported from "node_modules/.deno/framer-motion@12.23.12/node_modules/framer-motion/dist/es/render/dom/utils/filter-props.mjs". Consider disabling environments.client.noExternal or remove the built-in dependency.
  Plugin: vite:import-analysis
  File: fresh-motion-issue-repro/node_modules/.deno/framer-motion@12.23.12/node_modules/framer-motion/dist/es/render/dom/utils/filter-props.mjs:1:26
  1  |  import{createRequire}from"node:module";const require=createRequire(import.meta.url);import{isValidMotionProp}from'../...
     |                            ^
  2  |  shouldForward=key=>key.startsWith("on")?!isValidMotionProp(key):isValidProp(key);}/**
  3  |   * Emotion and Styled Components both allow users to pass through arbitrary props to their components (x2)
6:21:23 PM [vite] (client) Pre-transform error: Cannot bundle built-in module "node:module" imported from "node_modules/.deno/framer-motion@12.23.12/node_modules/framer-motion/dist/es/render/dom/utils/filter-props.mjs". Consider disabling environments.client.noExternal or remove the built-in dependency.
  Plugin: vite:import-analysis
  File: fresh-motion-issue-repro/node_modules/.deno/framer-motion@12.23.12/node_modules/framer-motion/dist/es/render/dom/utils/filter-props.mjs:1:26
  1  |  import{createRequire}from"node:module";const require=createRequire(import.meta.url);import{isValidMotionProp}from'../...
     |                            ^
  2  |  shouldForward=key=>key.startsWith("on")?!isValidMotionProp(key):isValidProp(key);}/**
  3  |   * Emotion and Styled Components both allow users to pass through arbitrary props to their components (x3)
6:21:23 PM [vite] Internal server error: Cannot bundle built-in module "node:module" imported from "node_modules/.deno/framer-motion@12.23.12/node_modules/framer-motion/dist/es/render/dom/utils/filter-props.mjs". Consider disabling environments.client.noExternal or remove the built-in dependency.
  Plugin: vite:import-analysis
  File: fresh-motion-issue-repro/node_modules/.deno/framer-motion@12.23.12/node_modules/framer-motion/dist/es/render/dom/utils/filter-props.mjs:1:26
  1  |  import{createRequire}from"node:module";const require=createRequire(import.meta.url);import{isValidMotionProp}from'../...
     |                            ^
  2  |  shouldForward=key=>key.startsWith("on")?!isValidMotionProp(key):isValidProp(key);}/**
  3  |   * Emotion and Styled Components both allow users to pass through arbitrary props to their components
      at ResolveIdContext._formatLog (fresh-motion-issue-repro/node_modules/.deno/vite@7.1.5_1/node_modules/vite/dist/node/chunks/dep-M_KD0XSK.js:31527:43)
      at ResolveIdContext.error (fresh-motion-issue-repro/node_modules/.deno/vite@7.1.5_1/node_modules/vite/dist/node/chunks/dep-M_KD0XSK.js:31524:14)
      at ResolveIdContext.handler (fresh-motion-issue-repro/node_modules/.deno/vite@7.1.5_1/node_modules/vite/dist/node/chunks/dep-M_KD0XSK.js:11880:13)
      at EnvironmentPluginContainer.resolveId (fresh-motion-issue-repro/node_modules/.deno/vite@7.1.5_1/node_modules/vite/dist/node/chunks/dep-M_KD0XSK.js:31245:56)
      at eventLoopTick (ext:core/01_core.js:179:7)
      at async ResolveIdContext.resolve (fresh-motion-issue-repro/node_modules/.deno/vite@7.1.5_1/node_modules/vite/dist/node/chunks/dep-M_KD0XSK.js:31457:13)
      at async ResolveIdContext.resolveId (https://jsr.io/@fresh/plugin-vite/1.0.2/src/plugins/deno.ts:74:19)
      at async EnvironmentPluginContainer.resolveId (fresh-motion-issue-repro/node_modules/.deno/vite@7.1.5_1/node_modules/vite/dist/node/chunks/dep-M_KD0XSK.js:31245:19)
      at async TransformPluginContext.resolve (fresh-motion-issue-repro/node_modules/.deno/vite@7.1.5_1/node_modules/vite/dist/node/chunks/dep-M_KD0XSK.js:31457:13)
      at async normalizeUrl (fresh-motion-issue-repro/node_modules/.deno/vite@7.1.5_1/node_modules/vite/dist/node/chunks/dep-M_KD0XSK.js:29988:22)
      at async fresh-motion-issue-repro/node_modules/.deno/vite@7.1.5_1/node_modules/vite/dist/node/chunks/dep-M_KD0XSK.js:30054:32
      at async Promise.all (index 0)
      at async TransformPluginContext.transform (fresh-motion-issue-repro/node_modules/.deno/vite@7.1.5_1/node_modules/vite/dist/node/chunks/dep-M_KD0XSK.js:30022:4)
      at async EnvironmentPluginContainer.transform (fresh-motion-issue-repro/node_modules/.deno/vite@7.1.5_1/node_modules/vite/dist/node/chunks/dep-M_KD0XSK.js:31325:14)
      at async loadAndTransform (fresh-motion-issue-repro/node_modules/.deno/vite@7.1.5_1/node_modules/vite/dist/node/chunks/dep-M_KD0XSK.js:26407:26)
      at async viteTransformMiddleware (fresh-motion-issue-repro/node_modules/.deno/vite@7.1.5_1/node_modules/vite/dist/node/chunks/dep-M_KD0XSK.js:27492:20)
```
