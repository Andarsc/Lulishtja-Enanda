const lula = document.querySelector("#lula");
const mesazhi = document.querySelector("#mesazhi");
const shtoPull = document.querySelector("#shtoPull");
const resetPull = document.querySelector("#resetPull");
let piket = Number(localStorage.getItem("piket")) || 0;
const maksimumi = 12;
function shfaqKarten() {
    lula.innerHTML = "";
    for (let i = 1; i <= maksimumi; i++) {
        const vula = document.createElement("span");
        vula.textContent = i;
        if (i <= piket) {
            vula.classList.add("plot");
            vula.textContent = "✓";
        }
        lula.appendChild(vula);
    }
     if (piket === 12) {
        mesazhi.textContent =
            "Urime! Keni fituar një buqetë falas.";
    } else if (piket >= 5) {
        mesazhi.textContent =
            "Keni " + piket + " pikë. Keni fituar 10% zbritje.";
    } else {
        mesazhi.textContent =
            "Keni " + piket + " nga 12 pikë.";
    }
    if (shtoPull !== null) {
        shtoPull.disabled = piket >= maksimumi;
    }
}
if (shtoPull !== null) {
    shtoPull.addEventListener("click", function () {
        if (piket < maksimumi) {
            piket++;
            localStorage.setItem("piket", piket);
            shfaqKarten();
        }
    });
}
if (resetPull !== null) {
    resetPull.addEventListener("click", function () {
        piket = 0;
        localStorage.setItem("piket", piket);
        shfaqKarten();
    });
}
shfaqKarten();
