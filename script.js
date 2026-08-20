function add() {
    let num1 = document.getElementById("num1");
    let num2 = document.getElementById("num2");
    let result = document.getElementById("result");

    result.textContent = "Result: " + (parseInt(num1.value) + parseInt(num2.value));
}
function sub() {
    let num1 = document.getElementById("num1");
    let num2 = document.getElementById("num2");
    let result = document.getElementById("result");

    result.textContent = "Result: " + (parseInt(num1.value) - parseInt(num2.value));
}
function multi() {
    let num1 = document.getElementById("num1");
    let num2 = document.getElementById("num2");
    let result = document.getElementById("result");

    result.textContent = "Result: " + (parseInt(num1.value) * parseInt(num2.value));
}
function div() {
    let num1 = document.getElementById("num1");
    let num2 = document.getElementById("num2");
    let result = document.getElementById("result");

    result.textContent = "Result: " + (parseInt(num1.value) / parseInt(num2.value));
}
function sqrt() {
    let num1 = document.getElementById("num1");
    let num2 = document.getElementById("num2");
    let result = document.getElementById("result");

    result.textContent = "Result: " + (parseInt(num1.value))**0.5;
}
function power() {
    let num1 = document.getElementById("num1");
    let num2 = document.getElementById("num2");
    let result = document.getElementById("result");

    result.textContent = "Result: " + (parseInt(num1.value) ** parseInt(num2.value));
    
}