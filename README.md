# People's Pharmacy — NHS Flu Vaccine Eligibility & Walk-In Checker

**Author / Student:** Chhatra Baral  
**Contact Email:** [chhatra.baral@gmail.com](mailto:chhatra.baral@gmail.com)  
**Qualification:** Gateway Qualifications Level 5 Diploma in Web Application Development  
**Unit:** Unit 2 — Interactive Frontend Development (K/617/9938)  
**Live Deployment:** [https://chhatrab.github.io/peoples-pharmacy-flu-checker/](https://chhatrab.github.io/peoples-pharmacy-flu-checker/)  
**GitHub Repository:** [https://github.com/ChhatraB/peoples-pharmacy-flu-checker](https://github.com/ChhatraB/peoples-pharmacy-flu-checker)  



## 1. Project Overview & Purpose
This interactive web application extends the **People's Pharmacy** digital presence created in Project 1 by providing patients with a real-time **NHS Flu Vaccine Eligibility & Walk-In Pass Checker**. 

In line with NHS community pharmacy vaccination guidelines, patients aged 65+ or those living with specific long-term health conditions (such as asthma, COPD, heart disease, chronic kidney disease, liver disease, diabetes, weakened immunity, neurological conditions, spleen/sickle cell conditions, or a BMI of 40+) are at higher risk of hospitalisation from flu and qualify for a **free walk-in NHS flu vaccination**. This tool allows patients or carers to check eligibility in under 30 seconds and generate a personalized digital walk-in pass without needing a GP appointment.

---

## 2. User Experience (UX) & User Stories
* **As a patient with a long-term health condition**, I want to select my age group and tick my medical conditions so I can immediately find out if I qualify for a free NHS flu jab.
* **As a carer or family member**, I want a clear checklist of eligible NHS conditions so I can verify whether a relative can walk into the pharmacy for vaccination.
* **As an eligible walk-in patient**, I want to generate a digital walk-in pass with my preferred time window so I can present a clear reference code at the pharmacy counter.
* **As a user who makes an input mistake**, I want clear error messages and a one-click reset button so I can correct my selections easily.

### Design & Accessibility Choices
* **Colour Palette:** High-contrast NHS-inspired blues (`#005eb8`), clinical greens (`#007f3b`), dark slate (`#1d2b3a`), and crisp white/light grey surfaces (`#ffffff` / `#f0f4f5`) to meet WCAG AA contrast guidelines.
* **Typography & Layout:** Clean, readable sans-serif typography (`Arial`) with structured card containers, mobile-responsive CSS Grid/Flexbox layouts, and ARIA live regions (`aria-live="polite"`) so screen readers announce dynamic results automatically.

---

## 3. Interactive Features Implemented
1. **Age Bracket Validation:** Prevents empty submissions and displays an accessible red alert message (`#age-error`) if the user clicks "Check Eligibility" without choosing an age bracket.
2. **Dynamic NHS Condition Evaluator (`script.js`):** Uses `document.querySelectorAll(".condition:checked")` and array iteration (`forEach`) to collect ticked clinical risk factors, evaluate eligibility via conditional logic (`if / else if / else`), and dynamically render a custom `<ul>` list explaining why the user qualifies.
3. **Conditional Result Cards:** Dynamically switches CSS classes (`eligible` green border vs. `not-eligible` blue border) and tailors guidance for 65+, clinically at-risk 18–64, healthy 18–64 (private option), and under-18 patients (school/GP pathway).
4. **Walk-In Digital Pass Generator:** Unlocks when a patient is eligible for walk-in service, validates the patient's first name, generates a unique 4-digit reference code (`PP-FLU-XXXX`) using `Math.random()`, and displays a formatted digital counter pass.
5. **Full Form Reset:** Clears all dropdowns, checkboxes, error alerts, and dynamic cards back to their initial state in a single click.

---

## 4. Technologies Used
* **HTML5:** Semantic structure (`<header>`, `<nav>`, `<main>`, `<section>`, `<footer>`) and accessible form labels.
* **CSS3:** Custom responsive styling, Flexbox, CSS Grid, media queries (`@media (max-width: 600px)`), and visual state classes.
* **JavaScript (ES6):** Vanilla DOM manipulation, event listeners (`click`), array methods, input validation, and dynamic HTML element creation (`document.createElement`).
* **Git & GitHub / GitHub Pages:** Version control and static cloud hosting.

---

## 5. Testing & Validation

### Manual Functional Testing
| Test Case | User Action | Expected Outcome | Result |
| :--- | :--- | :--- | :---: |
| **Empty Age Validation** | Click "Check Eligibility" with no age selected | Red error message appears; result card remains hidden | Pass |
| **65+ Eligibility** | Select "65 years old or over" and click Check | Green "Eligible: Free NHS Flu Vaccine" card appears + Pass Generator unlocks | Pass |
| **Clinical Risk Condition** | Select "18 to 64", tick "Asthma, COPD or cystic fibrosis", click Check | Green card lists condition and unlocks Pass Generator | Pass |
| **Healthy 18–64 Private Path** | Select "18 to 64", leave all conditions unticked, click Check | Blue "Private Walk-In Flu Jab Available (£18.00)" card appears + Pass Generator unlocks | Pass |
| **Under 18 Pathway** | Select "Under 18", leave conditions unticked, click Check | Blue card advises school/GP nasal spray route; Pass Generator stays hidden | Pass |
| **Pass Generator Validation** | Click "Generate Walk-In Pass" with blank name field | Red name error appears; digital ticket remains hidden | Pass |
| **Digital Pass Creation** | Enter first name, pick Morning window, click Generate | Dashed digital ticket displays name, service type, time window, and `PP-FLU-XXXX` code | Pass |
| **Reset Button** | Click "Reset Form" after generating a pass | All inputs cleared and all dynamic cards/errors hidden | Pass |

### Code Validation
* **HTML5:** Validated via the W3C Markup Validation Service with zero errors.
* **CSS3:** Validated via the W3C CSS Validation Service (Jigsaw) with zero errors.
* **JavaScript:** Tested in Google Chrome DevTools Console with zero runtime errors across desktop and mobile viewport sizes.

---

## 6. Deployment (GitHub Pages)
This project was developed locally and deployed to **GitHub Pages** by **Chhatra Baral**:
1. Created a clean GitHub repository containing `index.html`, `style.css`, `script.js`, and `README.md`.
2. Committed and pushed all project files to the `main` branch.
3. Opened **Repository Settings → Pages**, selected the `main` branch and `/root` folder, and saved to publish the live site.

---

## 7. Credits & Attribution
* **Clinical Eligibility Criteria:** Based on official UK NHS Community Pharmacy Seasonal Influenza Vaccination guidelines.
* **Code & Design:** Written and structured by **Chhatra Baral** (`chhatra.baral@gmail.com`) as original coursework for Unit 2 (Interactive Frontend Development).

## 8. Reflection & Evaluation

This project enabled me to apply HTML5, CSS3 and JavaScript to create a fully interactive healthcare-focused web application. Through the project, I strengthened my understanding of DOM manipulation, event handling, form validation and responsive design.

One challenge was implementing eligibility logic that correctly handled multiple user pathways while maintaining an accessible user experience. This was addressed through clear conditional statements and dynamic content updates.

In the future I would enhance the application by introducing Local Storage, automated testing, improved accessibility testing and integration with online appointment booking services.

Overall, the project successfully demonstrates the interactive frontend development skills required within Unit 2 and provides a practical solution for NHS flu vaccination eligibility checking.
