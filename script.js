let password = document.getElementById("password");
let meter = document.getElementById("meter-fill");
let strengthText = document.getElementById("strength-text");

// rule items
let len = document.getElementById("len");
let lower = document.getElementById("lower");
let upper = document.getElementById("upper");
let num = document.getElementById("num");
let sym = document.getElementById("sym");

password.addEventListener("input", function() {
    let val = password.value;
    let strength = 0;

    // RULE CHECKS
    toggleRule(len, val.length >= 8);
    toggleRule(lower, /[a-z]/.test(val));
    toggleRule(upper, /[A-Z]/.test(val));
    toggleRule(num, /\d/.test(val));
    toggleRule(sym, /[^A-Za-z0-9]/.test(val));

    if (val.length >= 8) strength++;
    if (/[a-z]/.test(val)) strength++;
    if (/[A-Z]/.test(val)) strength++;
    if (/\d/.test(val)) strength++;
    if (/[^A-Za-z0-9]/.test(val)) strength++;

    updateStrength(strength);
});

function toggleRule(element, condition) {
    if (condition) {
        element.classList.add("valid");
    } else {
        element.classList.remove("valid");
    }
}

function updateStrength(level) {
    switch(level) {
        case 0:
            meter.style.width = "0%";
            strengthText.innerText = "Strength: None";
            meter.style.background = "#ff3b30";
            break;

        case 1:
            meter.style.width = "20%";
            strengthText.innerText = "Strength: Very Weak";
            meter.style.background = "#ff3b30";
            break;

        case 2:
            meter.style.width = "40%";
            strengthText.innerText = "Strength: Weak";
            meter.style.background = "#ff6a30";
            break;

        case 3:
            meter.style.width = "60%";
            strengthText.innerText = "Strength: Medium";
            meter.style.background = "#ffc107";
            break;

        case 4:
            meter.style.width = "80%";
            strengthText.innerText = "Strength: Strong";
            meter.style.background = "#4cd964";
            break;

        case 5:
            meter.style.width = "100%";
            strengthText.innerText = "Strength: Very Strong";
            meter.style.background = "#00e676";
            break;
    }
}
