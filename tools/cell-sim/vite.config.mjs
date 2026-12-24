// Builds src/lib/cell-sim/cell-sim.js from the Event Sim project, which lives next to this one's
// source on Vignesh's PC. Only needed after a change there or in embed.ts:
//   node "D:/playground/Event Sim/node_modules/vite/bin/vite.js" build --config tools/cell-sim/vite.config.mjs
// Then compact it, which also strips the source paths (this repo is public):
//   npx esbuild src/lib/cell-sim/cell-sim.js --minify --legal-comments=inline --outfile=src/lib/cell-sim/cell-sim.js --allow-overwrite
import { fileURLToPath } from 'node:url';

const SIM = process.env.EVENT_SIM ?? 'D:/playground/Event Sim';
const here = (p) => fileURLToPath(new URL(p, import.meta.url));

export default {
  root: here('.'),
  configFile: false,
  resolve: {
    alias: [
      { find: '@sim', replacement: `${SIM}/src` },
      { find: /^three$/, replacement: `${SIM}/node_modules/three/build/three.module.js` },
      { find: /^three\/addons\//, replacement: `${SIM}/node_modules/three/examples/jsm/` },
    ],
  },
  build: {
    target: 'es2022',
    outDir: here('../../src/lib/cell-sim'),
    emptyOutDir: false,
    minify: true,
    lib: { entry: here('embed.ts'), formats: ['es'], fileName: () => 'cell-sim.js' },
  },
};
