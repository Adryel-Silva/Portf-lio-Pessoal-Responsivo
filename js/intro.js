
const progress = document.querySelector(".progress");
const percentage = document.querySelector(".percentage");

let value = 0;

const interval = setInterval(() => {
    value++;

    percentage.textContent = value + "%";

    if (value >= 100) {
        clearInterval(interval);

        document.querySelector(".intro").style.transition =
            "opacity 0.8s ease";

        document.querySelector(".intro").style.opacity = "0";

        setTimeout(() => {
            window.location.href = "index.html";
        }, 800);
    }

}, 35);
