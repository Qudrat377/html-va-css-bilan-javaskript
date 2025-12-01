const elH1HA = document.querySelector(".h1-2");
const elH1YOQ = document.querySelector(".h1-4");
const elInput = document.querySelector(".input");
const elCheckboxInputOne = document.querySelector(".checkbox-1");
const elCheckboxInputTwo = document.querySelector(".checkbox-2");

// checked
let online1 = false;
let online2 = false;
let inputValue = +elInput.value;
// bir
elCheckboxInputOne.addEventListener("click", function (evt) {
  online1 = evt.target.checked;

if (online1 === true) {
    elH1YOQ.style.color = "#ff0d00ff";
}else{
    elH1YOQ.style.color = "#000000ff";
}

if (online1 === true && online2 === true) {
    elH1HA.style.color = "#00ff15ff"
    elH1YOQ.style.color = "#000000ff";
}
else if(online2 === true) {
    elH1HA.style.color = "#00ff15ff"
    elH1YOQ.style.color = "#000000ff";
}

});

// ikki
elCheckboxInputTwo.addEventListener("click", function (event) {
  online2 = event.target.checked;

  if (online2 === true) {
    elH1HA.style.color = "#00ff15ff"
  }else{
    elH1HA.style.color = "#000000ff";
  }
if (online1 === true && online2 === true) {
    elH1HA.style.color = "#00ff15ff"
    elH1YOQ.style.color = "#000000ff";
}else if(online2 === true) {
    elH1HA.style.color = "#00ff15ff"
    elH1YOQ.style.color = "#000000ff";
}
else if (online1 === true) {
    elH1HA.style.color = "#000000ff";
    elH1YOQ.style.color = "#ff0d00ff";
} else {
  elH1YOQ.style.color = "#000000ff";
}
});

// ikki();

function havo() {
elInput.addEventListener("input", function () {
   inputValue = +elInput.value;
  console.log(inputValue);

  if (inputValue >= 5 && inputValue <= 30) {
    elH1HA.style.color = "#00ff15ff";
    elH1YOQ.style.color = "#000000ff";
  } else {
    elH1YOQ.style.color = "#ff0d00ff";
    elH1HA.style.color = "#000000ff";
  }
});
}
havo()
