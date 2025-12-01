const calculateScreen = document.querySelector(".calculate")
const resultScreen = document.querySelector(".result")

// Varable to store the calculation value
let calculateValue = ""

// Arry of valid operators

const operators = ["%", "/", "*", "-", "+"]

// <
// sinov tariqasida at(-1) funksiyasini ishlatib ko'rsatdi
// const num = "123"
// console.log(num.at(-1));
// >

// function called when a number is pressed

function tapNum(numValue) {

    // Prevent a decimal point from being added when calculation string is empty 

    if (calculateValue == "" && numValue == ".") {
       return;
    }

    // Prevent consective decimal points from being added

    if (calculateValue.at(-1) == "." && numValue == ".") {
        return;
    }

    // Add the number to the calculation screen  
    
    addCallculateScreen(numValue)
    
}

// Function called when am operator is pressed

function tapOperator(operatorValue) {

    // Do not allow an operator if the calculation is empty

    if (calculateValue == "") return;

    // Prevent consecutive operators from being

    if (operators.some(operator => calculateValue.at(-1) == operator)) {
        return
    }

    // If there is a previous result and it's not an error Use that result as the starting value
    // for next calculation 

    if (resultScreen.textContent != "" && resultScreen.textContent != "Error") {
        calculateValue = resultScreen.textContent
        resultScreen.textContent = ""
    }

    addCallculateScreen(operatorValue)
}

// Function called when the equals (*) button is pressed

function tapResult() {

    try {

        resultScreen.textContent = eval(calculateValue)
        
    } catch (error) {
        resultScreen.textContent = "Error"
    }
}

// Function called when the clear (C) button is pressed

function tapClear() {
    // Clean the calculation value 

    calculateValue = "" 

    // Resed the calculation and result screen 
    calculateScreen.textContent = calculateValue
    resultScreen.textContent = ""
}

// Function called when the delete (DEL) button is pressed

function tapDel() {

    // Remove the last character from the calculation string 

    calculateValue = calculateValue.slice(0, -1)

    // clear the result screen

    resultScreen.textContent = ""

    // Update the calculation screen

    calculateScreen.textContent = calculateValue
}

// Function to add a value to the clculation screen

function addCallculateScreen(value) {

    // Append the value to the calculation strin

    calculateValue += value

    // Update the calculation screen displey

    calculateScreen.textContent = calculateValue
}