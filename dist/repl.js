import readline from 'readline';
import { getCommands } from './command_registry.js';
export function cleanInput(input) {
    const userInput = input.trim().split(/\s+/)
        .filter(word => word.length > 0)
        .map(word => word.toLowerCase());
    return userInput;
}
//  The /\s+/ regex is necessary to handle multiple consecutive spaces correctly.
export function startREPL() {
    const commands = getCommands();
    const rl = readline.createInterface({
        input: process.stdin,
        output: process.stdout,
        prompt: 'Agent> '
    });
    rl.prompt();
    rl.on('line', (line) => {
        const cleanedInput = cleanInput(line);
        // If input is empty, just prompt again
        if (cleanedInput.length === 0) {
            rl.prompt();
            return;
        }
        const command = cleanedInput[0];
        const handler = commands[command];
        if (handler) {
            try {
                handler.callback(commands);
            }
            catch (error) {
                console.log(`Error: ${error}`);
            }
        }
        else {
            console.log('Unknown command');
        }
        rl.prompt();
    }).on('close', () => {
        console.log('Exiting REPL');
        process.exit(0);
    });
}
