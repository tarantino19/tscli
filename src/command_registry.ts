import type { CLICommand } from "./command.js";
import { exitCommand } from "./command_exit.js";
import { helpCommand } from "./command_help.js";

export function getCommands(): Record<string, CLICommand> {
  return {
    "help": helpCommand,
    "exit": exitCommand,
  };
}
