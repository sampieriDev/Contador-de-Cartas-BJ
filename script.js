document.addEventListener('DOMContentLoaded', () => {
    const totalSpan = document.getElementById('total');
    const addBtn = document.getElementById('addBtn');
    const subtractBtn = document.getElementById('subtractBtn');

    let count = 0;

    function updateDisplay() {
        totalSpan.textContent = count;
    }

    addBtn.addEventListener('click', () => {
        count++;
        updateDisplay();
    });

    subtractBtn.addEventListener('click', () => {
        count--;
        updateDisplay();
    });

    updateDisplay(); // Inicializar el display con el valor de count
});
