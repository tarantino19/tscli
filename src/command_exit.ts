import type { CLICommand, State } from "./state.js";

export function commandExit(state: State): void {
  console.log('Closing the Pokedex... Goodbye!');
  state.rl.close();
  process.exit(0);
}

export const exitCommand: CLICommand = {
  name: "exit",
  description: "Exit the Pokedex",
  callback: commandExit,
};