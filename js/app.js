let count = 0;

const countEl = document.getElementById("count");
const btnMinus = document.getElementById("btn-minus");
const btnPlus = document.getElementById("btn-plus");

btnPlus.addEventListener("click", function () {
    if (count < 20) {
        count = count + 1;
    }
    countEl.textContent = count;
});

btnMinus.addEventListener("click", function () {
    if (count > 0) {
        count = count - 1;
    }
    countEl.textContent = count;
});