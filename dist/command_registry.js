import { exitCommand } from "./command_exit.js";
import { helpCommand } from "./command_help.js";
export function getCommands() {
    return {
        "help": helpCommand,
        "exit": exitCommand,
    };
}
