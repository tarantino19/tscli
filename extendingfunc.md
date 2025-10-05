# Adding New Functionality to the Pokedex CLI

This guide explains how to add new commands to the Pokedex CLI application.

## Step-by-Step Instructions

### 1. Create a New Command File

Create a new file in the `src/` directory following the naming pattern: `command_<commandname>.ts`

Example: `src/command_search.ts`

### 2. Define Your Command Function

Import the necessary types and create your command function:

```typescript
import type { CLICommand, State } from "./state.js";

export function commandSearch(state: State): void {
  // Your command logic here
  // Access readline interface: state.rl
  // Access other commands: state.commands

  console.log('Searching Pokemon...');
}
```

### 3. Export the Command Object

Create and export a command object that implements the `CLICommand` type:

```typescript
export const searchCommand: CLICommand = {
  name: "search",
  description: "Search for a Pokemon",
  callback: commandSearch,
};
```

### 4. Register Your Command

Open `src/command_registry.ts` and:

1. Import your command:
```typescript
import { searchCommand } from "./command_search.js";
```

2. Add it to the commands registry:
```typescript
export function getCommands(): Record<string, CLICommand> {
  return {
    "help": helpCommand,
    "exit": exitCommand,
    "search": searchCommand,  // Add your command here
  };
}
```

### 5. Test Your Command

Run the application and test your new command:

```bash
npm run dev
```

Then type your command name in the REPL prompt:
```
Agent> search
```

## Available State Properties

When writing your command callback, you have access to:

- `state.rl` - The readline Interface for user input/output
- `state.commands` - Registry of all available commands

## Example: Complete Command File

```typescript
import type { CLICommand, State } from "./state.js";

export function commandInfo(state: State): void {
  console.log('Pokedex v1.0.0');
  console.log('Total commands:', Object.keys(state.commands).length);
}

export const infoCommand: CLICommand = {
  name: "info",
  description: "Display Pokedex information",
  callback: commandInfo,
};
```

## Notes

- Command names in the registry should match the `name` property in your command object
- All command callbacks receive the `State` object as their only parameter
- Commands are case-insensitive (automatically converted to lowercase)
- Use `state.rl.close()` if you need to close the readline interface
