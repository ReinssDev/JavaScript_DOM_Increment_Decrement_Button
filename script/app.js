import { updateDisplay, handleIncrement, handleDecrement, handleClear } from "./function.js";
import { elements } from "./config.js";

const init = () => {
    elements.incrementBtn.addEventListener('click', handleIncrement);
    elements.decrementBtn.addEventListener('click', handleDecrement);
    elements.clearBtn.addEventListener('click', handleClear);

    updateDisplay();
}

init();