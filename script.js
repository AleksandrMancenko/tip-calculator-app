const tipForm = document.getElementById("form");
const billInput = document.getElementById("bill");
const tipOptions = document.getElementById("tip-options");
const tipCustomInput = document.getElementById("custom");
const peopleInput = document.getElementById("people");
const peopleError = document.getElementById("people-error");
const tipAmount = document.getElementById("tip-amount");
const tipTotal = document.getElementById("total");
const resetButton = document.getElementById("reset");


const state = {
    selectedInput: null,
    selectedButton: null,
}

console.log(tipForm);
console.log(billInput);
console.log(tipOptions);
console.log(tipCustomInput);
console.log(tipAmount);
console.log(tipTotal);
console.log(peopleInput);
console.log(peopleError);
console.log(resetButton);