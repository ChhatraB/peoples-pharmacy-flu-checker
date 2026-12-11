// DOM Elements for Eligibility Checker
const ageSelect = document.getElementById("age-group");
const checkBtn = document.getElementById("check-btn");
const resetBtn = document.getElementById("reset-btn");
const ageError = document.getElementById("age-error");
const resultBox = document.getElementById("result-box");
const resultTitle = document.getElementById("result-title");
const resultText = document.getElementById("result-text");
const reasonsList = document.getElementById("selected-reasons");

// DOM Elements for Walk-In Pass Generator
const passGenerator = document.getElementById("pass-generator");
const patientNameInput = document.getElementById("patient-name");
const visitTimeSelect = document.getElementById("visit-time");
const generatePassBtn = document.getElementById("generate-pass-btn");
const nameError = document.getElementById("name-error");
const digitalTicket = document.getElementById("digital-ticket");

// Track current service status for the pass
let currentServiceType = "";

// Step 1: Check NHS Flu Vaccine Eligibility
checkBtn.addEventListener("click", function () {
    const selectedAge = ageSelect.value;

    // Validate age selection
    if (selectedAge === "") {
        ageError.classList.remove("hidden");
        resultBox.classList.add("hidden");
        return;
    }
    ageError.classList.add("hidden");

    // Gather all checked conditions
    const checkedBoxes = document.querySelectorAll(".condition:checked");
    const conditions = [];
    checkedBoxes.forEach(function (box) {
        conditions.push(box.value);
    });

    // Reset previous result state
    reasonsList.innerHTML = "";
    digitalTicket.classList.add("hidden");
    nameError.classList.add("hidden");
    resultBox.classList.remove("hidden", "eligible", "not-eligible");

    // Evaluate NHS Eligibility Criteria
    if (selectedAge === "65plus" || conditions.length > 0) {
        currentServiceType = "Free NHS Flu Vaccination";
        resultBox.classList.add("eligible");
        resultTitle.textContent = "Eligible: Free NHS Flu Vaccine";
        resultText.textContent = "You qualify for a free NHS flu vaccination at People's Pharmacy based on:";

        if (selectedAge === "65plus") {
            const ageItem = document.createElement("li");
            ageItem.textContent = "Aged 65 years or over";
            reasonsList.appendChild(ageItem);
        }

        conditions.forEach(function (item) {
            const li = document.createElement("li");
            li.textContent = item;
            reasonsList.appendChild(li);
        });

        passGenerator.classList.remove("hidden");
    } else if (selectedAge === "under18") {
        resultBox.classList.add("not-eligible");
        resultTitle.textContent = "School or GP Vaccination Recommended";
        resultText.textContent = "Patients under 18 without underlying risk conditions usually receive their free nasal spray vaccine through school or their GP surgery.";
        passGenerator.classList.add("hidden");
    } else {
        currentServiceType = "Private Walk-In Flu Vaccination (£18.00)";
        resultBox.classList.add("not-eligible");
        resultTitle.textContent = "Private Walk-In Flu Jab Available";
        resultText.textContent = "You do not meet the free NHS eligibility criteria, but you can still walk in for our private flu vaccination service (£18.00).";
        passGenerator.classList.remove("hidden");
    }

    // Smooth scroll to result
    resultBox.scrollIntoView({ behavior: "smooth" });
});

// Step 2: Generate Walk-In Pass
generatePassBtn.addEventListener("click", function () {
    const patientName = patientNameInput.value.trim();

    // Validate name input
    if (patientName === "") {
        nameError.classList.remove("hidden");
        digitalTicket.classList.add("hidden");
        return;
    }
    nameError.classList.add("hidden");

    // Generate a simple random 4-digit reference number
    const randomNum = Math.floor(1000 + Math.random() * 9000);
    const refCode = "PP-FLU-" + randomNum;

    // Populate and reveal the digital pass
    document.getElementById("ticket-name").textContent = patientName;
    document.getElementById("ticket-service").textContent = currentServiceType;
    document.getElementById("ticket-time").textContent = visitTimeSelect.value;
    document.getElementById("ticket-code").textContent = refCode;

    digitalTicket.classList.remove("hidden");
});

// Step 3: Reset All Fields
resetBtn.addEventListener("click", function () {
    ageSelect.value = "";
    patientNameInput.value = "";
    visitTimeSelect.selectedIndex = 0;

    document.querySelectorAll(".condition").forEach(function (box) {
        box.checked = false;
    });

    ageError.classList.add("hidden");
    nameError.classList.add("hidden");
    resultBox.classList.add("hidden");
    passGenerator.classList.add("hidden");
    digitalTicket.classList.add("hidden");
});