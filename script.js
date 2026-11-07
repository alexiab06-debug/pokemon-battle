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

const log = document.getElementById('log');
let battleCount = 0;

function buildBattleCard(poke1, poke2) {
    const stat1 = poke1.stats.reduce((sum, stat) => sum + stat.base_stat, 0);
    const stat2 = poke2.stats.reduce((sum, stat) => sum + stat.base_stat, 0);

    const card = document.createElement('div');
    card.className = 'battle-card';

    const result = document.createElement('h3');
    if (stat1 > stat2) {
        result.textContent = `${poke1.name} wins!`;
    } else if (stat2 > stat1) {
        result.textContent = `${poke2.name} wins!`;
    } else {
        result.textContent = "It's a tie!";
    }
    card.appendChild(result);

    const competitors = document.createElement('div');
    competitors.className = 'competitors';

    // Build first Pokemon
    competitors.appendChild(createPokemonDisplay(poke1, stat1, stat1 > stat2));
    // Build second Pokemon
    competitors.appendChild(createPokemonDisplay(poke2, stat2, stat2 > stat1));

    card.appendChild(competitors);

    // Remove Button
    const removeBtn = document.createElement('button');
    removeBtn.textContent = 'Remove';
    removeBtn.addEventListener('click', () => {
        card.remove();
        updateCount(-1);
    });
    card.appendChild(removeBtn);

    log.appendChild(card);
    updateCount(1);
}

function createPokemonDisplay(data, totalStats, isWinner) {
    const wrapper = document.createElement('div');
    wrapper.className = 'pokemon';

    const img = document.createElement('img');
    img.setAttribute('src', data.sprites.front_default);
    img.setAttribute('alt', data.name);
    wrapper.appendChild(img);

    const info = document.createElement('div');
    
    const nameEl = document.createElement('strong');
    nameEl.textContent = data.name;
    if (isWinner) nameEl.style.color = 'green';
    
    const typesEl = document.createElement('div');
    typesEl.textContent = data.types.map(t => t.type.name).join(', ');
    
    const statsEl = document.createElement('div');
    statsEl.textContent = `Total stats: ${totalStats}`;

    info.appendChild(nameEl);
    info.appendChild(typesEl);
    info.appendChild(statsEl);
    wrapper.appendChild(info);

    return wrapper;
}

const countDisplay = document.getElementById('battle-count');
const clearAllBtn = document.getElementById('clear-all');

function updateCount(change) {
    battleCount += change;
    countDisplay.textContent = `${battleCount} battle${battleCount === 1 ? '' : 's'}`;
}

clearAllBtn.addEventListener('click', () => {
    log.innerHTML = '';
    messageArea.textContent = '';
    battleCount = 0;
    updateCount(0);
});
