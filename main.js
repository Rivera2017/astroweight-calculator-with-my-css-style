let planets = [
    ['Pluto', 0.06],
    ['Neptune', 1.148],
    ['Uranus', 0.917],
    ['Saturn', 1.139],
    ['Jupiter', 2.640],
    ['Mars', 0.3895],
    ['Moon', 0.1655],
    ['Earth', 1],
    ['Venus', 0.9032],
    ['Mercury', 0.377],
    ['Sun', 27.9]
];

let dropdown = document.getElementById("planets")//selecting id from my html

planets.reverse().forEach(function (planet) {//go thru each planet in the array using .foreach
    let option = document.createElement("option")//creates a new option for evey planet
    option.value = planet[0]//this is letting us know which planet via code
    option.textContent = planet[0]//here is for the user so they can see the planets
    dropdown.appendChild(option)//puting it into the dropdown menu
})

function calculateWeight(weight, planetName) {//asking to take user weight and the planets multipler
    let find = planets.find(function (planet) { //using the .find to find what user selected
        return planet[0] === planetName//returning whatever user selected by using ===
    })
    return weight * find[1]//find[1] is the index which is the multiplyer
}

function handleClickEvent(e) {
    let userWeight = document.getElementById("user-weight").value;//taking user input
    let planetName = document.getElementById("planets").value//taking user planet input
    let result = calculateWeight(userWeight, planetName);//apllaying the inputs to my function
    let output = document.getElementById("output");//calling output from my html
    output.textContent = `If you were on ${planetName}, you would weigh ${result.toFixed(2)}lbs!`;
}//posting the result of user input

let button = document.getElementById("calculate-button")
button.onclick = handleClickEvent//telling it to run the code on click


let plutoCheckbox = document.getElementById("pluto-checkbox"); //geting the checkbox element from html

function populateDropdown() {
    dropdown.innerHTML = ''; // clear existing options

    planets.forEach(function(planet) {//looping through each planet using .forEach
     
        if (plutoCheckbox.checked && planet[0] === 'Pluto') return;// if Pluto is checked skip adding it to the dropdown

        let option = document.createElement('option');
        option.value = planet[0];                      //adding the rest of the planets to the dropdown
        option.textContent = planet[0];
        dropdown.appendChild(option);
    });
}

// Listen for checkbox changes and telling it to run the populateDropdown function
plutoCheckbox.addEventListener('change', populateDropdown);
