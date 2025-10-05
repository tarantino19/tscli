import type { CLICommand, State } from "./state.js";

export function commandHelp(state: State): void {
  console.log('Welcome to the Pokedex!');
  console.log('Usage:\n');

  Object.values(state.commands).forEach(cmd => {
    console.log(`${cmd.name}: ${cmd.description}`);
  });
}

export const helpCommand: CLICommand = {
  name: "help",
  description: "Displays a help message",
  callback: commandHelp,
};
