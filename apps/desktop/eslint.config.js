// Copyright (c) 2026 Falko Schumann. MIT license.

import {
  base,
  react,
  sheriff,
  defineConfig,
} from "@muspellheim/scripts/eslint";

/** @type {ReturnType<typeof defineConfig>} */
const config = defineConfig([base(), react, sheriff]);

export default config;
