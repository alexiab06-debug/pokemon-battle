const form = document.getElementById('battle-form');
const input1 = document.getElementById('poke1');
const input2 = document.getElementById('poke2');
const messageArea = document.getElementById('message-area');

form.addEventListener('submit', async (e) => {
    e.preventDefault();
    
    const name1 = input1.value.trim().toLowerCase();
    const name2 = input2.value.trim().toLowerCase();

    if (!name1 || !name2) {
        messageArea.textContent = "Please enter two Pokemon names.";
        return;
    }
    
    if (name1 === name2) {
        messageArea.textContent = "Please enter two different Pokemon.";
        return;
    }

    messageArea.textContent = "";
    input1.value = "";
    input2.value = "";

    try {
        const [res1, res2] = await Promise.all([
            fetch(`https://pokeapi.co/api/v2/pokemon/${name1}`),
            fetch(`https://pokeapi.co/api/v2/pokemon/${name2}`)
        ]);

        if (!res1.ok) {
            messageArea.textContent = `Could not find Pokemon named ${name1}.`;
            return;
        }
        if (!res2.ok) {
            messageArea.textContent = `Could not find Pokemon named ${name2}.`;
            return;
        }

        const data1 = await res1.json();
        const data2 = await res2.json();

        buildBattleCard(data1, data2);

    } catch (error) {
        messageArea.textContent = "PokeAPI couldn't be reached.";
    }
});
