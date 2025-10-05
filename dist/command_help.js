export function commandHelp(state) {
    console.log('Welcome to the Pokedex!');
    console.log('Usage:\n');
    Object.values(state.commands).forEach(cmd => {
        console.log(`${cmd.name}: ${cmd.description}`);
    });
}
export const helpCommand = {
    name: "help",
    description: "Displays a help message",
    callback: commandHelp,
};
