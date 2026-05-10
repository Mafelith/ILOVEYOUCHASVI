window.onload = function () {

    const wheel = document.getElementById("wheel");
    const spinBtn = document.getElementById("spinBtn");
    const resultPopup = document.getElementById("resultPopup");

    let rotation = 0;
    let spinning = false;

    spinBtn.onclick = function () {

        if (spinning) return;

        spinning = true;

        resultPopup.style.display = "none";

        rotation += 3600 + Math.floor(Math.random() * 2000);

        wheel.style.transition = "transform 4s ease-out";

        wheel.style.transform = "rotate(" + rotation + "deg)";

        setTimeout(function () {

            resultPopup.style.display = "block";

            spinning = false;

        }, 4000);
    };
};