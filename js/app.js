let count = 0;

const countEl = document.getElementById("count");
const totalEl = document.getElementById("total");
const discountLabel = document.getElementById("discount-label");
const btnMinus = document.getElementById("btn-minus");
const btnPlus = document.getElementById("btn-plus");

function update() {
    countEl.textContent = count;

    let total = count * 15;

    if (count >= 10) {
        total = total - total / 10;
        discountLabel.style.display = "block";
    } else {
        discountLabel.style.display = "none";
    }

    totalEl.textContent = total;
}

btnPlus.addEventListener("click", function () {
    if (count < 20) {
        count = count + 1;
    }
    update();
});

btnMinus.addEventListener("click", function () {
    if (count > 0) {
        count = count - 1;
    }
    update();
});

update();