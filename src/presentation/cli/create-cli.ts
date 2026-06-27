import { Command } from "commander";

const packageVersion = "0.1.0";

export function createCli(): Command {
  const program = new Command();

  program
    .name("disk-doctor")
    .description("Diagnose disk usage in developer workspaces.")
    .version(packageVersion)
    .option("-v, --verbose", "show more detailed output")
    .action((options: { verbose?: boolean }) => {
      if (options.verbose === true) {
        console.log("Verbose mode enabled.");
      }

      console.log("disk-doctor is ready. Disk scanning will be added in a later milestone.");
    });

  return program;
}
