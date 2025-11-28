// Buat object untuk menangkap semua element
const elements = {
    incrementBtn: document.getElementById("btnIncrement"),
    decrementBtn: document.getElementById("btnDecrement"),
    clearBtn: document.getElementById("btnClear"),
    display: document.getElementById("displayCount")
};

const state = {count: 0};

export {elements, state};