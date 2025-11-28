// Ambil element yang diperlukan
const incrementButton = document.getElementById('btnIncrement');
const decrementButton = document.getElementById('btnDecrement');
const clearButton = document.getElementById('btnClear');
const displayCount = document.getElementById('displayCount');
// Inisialisasi variable kosong
let count = 0;
incrementButton.addEventListener('click', () => {
    count++;
    displayCount.textContent = count;
});

decrementButton.addEventListener('click', () => {
    count--;
    displayCount.textContent = count;
});

clearButton.addEventListener('click', () => {
    count = 0;
    displayCount.textContent = count;
});