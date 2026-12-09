// Copyright (c) 2026 Falko Schumann. MIT license.

import {
  base,
  react,
  sheriff,
  defineConfig,
  web,
} from "@muspellheim/scripts/eslint";

const config = defineConfig([base(), react, sheriff, web]);

export default config;
