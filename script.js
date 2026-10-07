const form = document.getElementById("question-form");
const input = document.getElementById("question");
const chatBox = document.getElementById("chat-box");
const answer = document.getElementById("answer");

// Odeslání formuláře
form.addEventListener("submit", function(event) {
    event.preventDefault();

    const text = input.value.trim();

    if (text === "") {
        return;
    }

    // Zobrazí zprávu uživatele
    addMessage(text, "user");

    // Vymaže textové pole
    input.value = "";

    // Odpověď robota
    setTimeout(function() {
        const response = getBotResponse(text);

        addMessage(response, "bot");

        // Zapíše odpověď také do #answer
        answer.textContent = response;
    }, 500);
});

function addMessage(text, sender) {
    const message = document.createElement("div");

    message.classList.add("message", sender);
    message.textContent = text;

    chatBox.appendChild(message);

    // Automaticky posune chat dolů
    chatBox.scrollTop = chatBox.scrollHeight;
}

function getBotResponse(text) {
    const message = text.toLowerCase();

    if (
        message.includes("ahoj") ||
        message.includes("čau") ||
        message.includes("dobrý den")
    ) {
        return "Ahoj! 👋 S čím vám můžu pomoci?";
    }

    if (
        message.includes("počítač") ||
        message.includes("pc") ||
        message.includes("notebook")
    ) {
        return "Rozumím. Co přesně nefunguje? Můžete mi popsat problém.";
    }

    if (
        message.includes("internet") ||
        message.includes("wifi") ||
        message.includes("wi-fi")
    ) {
        return "Zkuste nejdříve restartovat router. Pokud problém pokračuje, zkontrolujte, jestli se k Wi-Fi mohou připojit jiná zařízení.";
    }

    if (
        message.includes("heslo") ||
        message.includes("password")
    ) {
        return "Pokud jste zapomněli heslo, použijte možnost „Zapomenuté heslo“ nebo kontaktujte administrátora.";
    }

    if (
        message.includes("kontakt") ||
        message.includes("telefon") ||
        message.includes("email") ||
        message.includes("e-mail")
    ) {
        return "Technickou podporu můžete kontaktovat na podpora@example.cz nebo na čísle +420 123 456 789.";
    }

    if (
        message.includes("děkuji") ||
        message.includes("díky")
    ) {
        return "Není zač! 😊 Kdyby něco, jsem tady.";
    }

    if (
        message.includes("konec") ||
        message.includes("nashledanou")
    ) {
        return "Nashledanou! 👋";
    }

    return "Tomu úplně nerozumím. 🤔 Zkuste problém popsat jinak nebo napište „kontakt“ pro informace o technické podpoře.";
}