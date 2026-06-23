// 1. Dono elements (textArea aur countDisplay) ko getElementById se select karo
const TextCounter = document.getElementById("textArea");
const countDisplay = document.getElementById("countDisplay");

// 2. textArea par "input" ka addEventListener lagao
TextCounter.addEventListener("input", function () {
  let currentLength = TextCounter.value.length;

  countDisplay.innerText = currentLength;
});

// 3. Event ke andar, textArea ki value ki length nikalo
//    aur countDisplay ke innerText ko update karo
