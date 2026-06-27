#!/usr/bin/env node

import { createCli } from "./presentation/cli/create-cli.js";

await createCli().parseAsync(process.argv);
