// Copyright (c) 2026 Falko Schumann. MIT license.

import { components, type SheriffConfig } from "@muspellheim/scripts/sheriff";

export const config: SheriffConfig = {
  ...components,
  // Vite imports the Rechnungsvorlage as string.
  ignoreFileExtensions: (defaults) => [...defaults, "html?raw"],
  entryPoints: {
    main: "src/main/main.ts",
    migrate: "src/main/migrate.ts",
    preload: "src/preload/preload.ts",
    renderer: "src/renderer/main.tsx",
  },
};
