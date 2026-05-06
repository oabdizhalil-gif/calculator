const input = document.getElementById("dispaly");

function getButtonValue(symbol) {
    input.value += symbol;
}
function clearDisplay() {
    input.value = "";
}
function calculate() {
    try {
        input.value = eval(input.value);
    }
    catch {
        input.value = "Error";
    }
    
}