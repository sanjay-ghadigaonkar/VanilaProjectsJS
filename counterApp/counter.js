let count = 0;
const minus = document.getElementById("minus");
const reset = document.getElementById("reset");
const countValue = document.getElementById("countDesplay");
const CountValue = document.getElementById("plush");
CountValue.addEventListener("click", function () {
  count = count + 1;
  countValue.innerText = count;
  console.log(countValue);
});

minus.addEventListener("click", function () {
  if (count > 0) {
    count = count - 1;
    countValue.innerText = count;
    console.log(countValue);
  }
});

reset.addEventListener("click", function () {
  if (count === 0) {
    alert("Value Reset Ho chuki Hai ");
  }
  count = 0;
  countValue.innerText = count;
  console.log(countValue);
});
