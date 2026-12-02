let count = 0;

const countEl = document.getElementById("count");
const totalEl = document.getElementById("total");
const discountLabel = document.getElementById("discount-label");
const maxMessage = document.getElementById("max-message");
const btnMinus = document.getElementById("btn-minus");
const btnPlus = document.getElementById("btn-plus");
const btnReset = document.getElementById("btn-reset");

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

    if (count === 20) {
        maxMessage.style.display = "block";
        btnPlus.classList.add("btn-disabled");
    } else {
        maxMessage.style.display = "none";
        btnPlus.classList.remove("btn-disabled");
    }

    if (count === 0) {
        btnMinus.classList.add("btn-disabled");
    } else {
        btnMinus.classList.remove("btn-disabled");
    }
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

btnReset.addEventListener("click", function () {
    count = 0;
    update();
});

document.addEventListener("keydown", function (event) {
    if (event.key === "ArrowUp" && count < 20) {
        count = count + 1;
        update();
    }
    if (event.key === "ArrowDown" && count > 0) {
        count = count - 1;
        update();
    }
});

update();