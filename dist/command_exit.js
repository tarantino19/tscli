export function commandExit(commands) {
    console.log('Closing the Pokedex... Goodbye!');
    process.exit(0);
}
export const exitCommand = {
    name: "exit",
    description: "Exit the Pokedex",
    callback: commandExit,
};
