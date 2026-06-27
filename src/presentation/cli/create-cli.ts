import { Command } from "commander";

const packageVersion = "0.1.0";

export function createCli(): Command {
  const program = new Command();

  program
    .name("devdiag-doctor")
    .description("Diagnose local development environment issues.")
    .version(packageVersion)
    .option("-v, --verbose", "show more detailed output")
    .action((options: { verbose?: boolean }) => {
      if (options.verbose === true) {
        console.log("Verbose mode enabled.");
      }

      console.log("devdiag-doctor is ready. Diagnostics will be added in a later milestone.");
    });

  return program;
}
