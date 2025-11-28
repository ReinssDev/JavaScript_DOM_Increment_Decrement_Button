import { elements} from "./config.js";
import { state } from "./config.js";

// Buat fungsi ketika displayCount nya bertambah
const updateDisplay = () => {
    elements.display.textContent = state.count;
}

// Buat fungsi event handler
const handleIncrement = () => {
    state.count++;
    updateDisplay();
}

const handleDecrement = () => {
    state.count--;
    updateDisplay();
}

const handleClear = () => {
    state.count = 0;
    updateDisplay();
}

export{updateDisplay, handleIncrement, handleDecrement, handleClear};