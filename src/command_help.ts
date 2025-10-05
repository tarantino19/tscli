import type { CLICommand } from "./command.js";

export function commandHelp(commands: Record<string, CLICommand>): void {
  console.log('Welcome to the Pokedex!');
  console.log('Usage:\n');

  Object.values(commands).forEach(cmd => {
    console.log(`${cmd.name}: ${cmd.description}`);
  });
}

export const helpCommand: CLICommand = {
  name: "help",
  description: "Displays a help message",
  callback: commandHelp,
};
