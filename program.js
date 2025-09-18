document.addEventListener('DOMContentLoaded', () => {
    const cardText = document.getElementById('card-text');
    const saveBtn = document.getElementById('save-btn');
    const cardsContainer = document.getElementById('cards-container');
    const colorButtons = document.querySelectorAll('.color-btn');

    let selectedColor = 'yellow'; // Cor padrão (amarelo)
    let cards = JSON.parse(localStorage.getItem('cards')) || [];

    // Carrega os cards salvos ao iniciar
    renderCards();

    // Seleciona a cor do card
    colorButtons.forEach(button => {
        button.addEventListener('click', () => {
            selectedColor = button.getAttribute('data-color');
        });
    });

    // Salva um novo card
    saveBtn.addEventListener('click', () => {
        const text = cardText.value.trim();
        if (text) {
            const newCard = { text, color: selectedColor, id: Date.now() };
            cards.push(newCard);
            localStorage.setItem('cards', JSON.stringify(cards));
            renderCards();
            cardText.value = ''; // Limpa o campo de texto
        }
    });

    // Renderiza todos os cards
    function renderCards() {
        cardsContainer.innerHTML = '';
        cards.forEach(card => {
            const cardElement = document.createElement('div');
            cardElement.className = `card ${card.color}`;
            cardElement.innerHTML = `
                <div class="card-actions">
                    <button onclick="editCard(${card.id})">✏️</button>
                    <button onclick="deleteCard(${card.id})">❌</button>
                </div>
                <p>${card.text}</p>
            `;
            cardsContainer.appendChild(cardElement);
        });
    }

    // Funções globais para editar/excluir
    window.deleteCard = (id) => {
        cards = cards.filter(card => card.id !== id);
        localStorage.setItem('cards', JSON.stringify(cards));
        renderCards();
    };

    window.editCard = (id) => {
        const card = cards.find(card => card.id === id);
        const newText = prompt('Editar tarefa:', card.text);
        if (newText !== null) {
            card.text = newText.trim();
            localStorage.setItem('cards', JSON.stringify(cards));
            renderCards();
        }
    };
});