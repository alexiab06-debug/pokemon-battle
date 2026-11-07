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

    // Next step: Fetch data here
});
