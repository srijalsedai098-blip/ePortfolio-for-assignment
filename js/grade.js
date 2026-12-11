// Grade calculator: reads three marks, validates them and shows a weighted result.
"use strict";

const gradeForm = document.querySelector("#grade-form");
const gradeResult = document.querySelector("#grade-result");

// Weights add up to 1 (100%)
const WEIGHTS = { coursework: 0.4, project: 0.4, exam: 0.2 };

function getBand(mark) {
  if (mark >= 70) return "Distinction";
  if (mark >= 60) return "Merit";
  if (mark >= 40) return "Pass";
  return "Fail";
}

function calculateTotal(marks) {
  return Object.keys(WEIGHTS).reduce(
    (total, key) => total + marks[key] * WEIGHTS[key],
    0
  );
}

gradeForm.addEventListener("submit", (event) => {
  event.preventDefault(); // stay on the page instead of reloading

  const marks = {};
  for (const key of Object.keys(WEIGHTS)) {
    const text = gradeForm.elements[key].value.trim();
    const value = Number(text);

    // Number("") is 0, so the empty case has to be checked separately
    if (text === "" || Number.isNaN(value) || value < 0 || value > 100) {
      gradeResult.textContent = `The ${key} mark must be a number from 0 to 100.`;
      gradeResult.classList.add("error");
      return;
    }
    marks[key] = value;
  }

  // Round to 1 decimal place first, so the band matches the number shown
  const total = Math.round(calculateTotal(marks) * 10) / 10;
  gradeResult.classList.remove("error");
  gradeResult.textContent = `Overall: ${total.toFixed(1)}% (${getBand(total)})`;
});
