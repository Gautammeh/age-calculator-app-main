
const dayInput = document.querySelector('#dayInput');
const monthInput = document.querySelector('#monthInput');
const yearInput = document.querySelector('#yearInput');

const arrowBtn = document.querySelector('#arrowIc');

const yearOutput = document.querySelector('#yearnum');
const monthOutput = document.querySelector('#monthnum');
const dayOutput = document.querySelector('#daysnum');

arrowBtn.addEventListener('click', handleCalculate);



function handleCalculate() {
  const day = dayInput.value.trim();
  const month = monthInput.value.trim();
  const year = yearInput.value.trim();

  if (!validateInputs(day, month, year)) return;

  const birthDate = new Date(year, month - 1, day);
  const today = new Date();

  let ageYears = today.getFullYear() - birthDate.getFullYear();
  let ageMonths = today.getMonth() - birthDate.getMonth();
  let ageDays = today.getDate() - birthDate.getDate();

  // Adjustments
  if (ageDays < 0) {
    ageMonths--;
    const lastMonth = new Date(today.getFullYear(), today.getMonth(), 0);
    ageDays += lastMonth.getDate();
  }

  if (ageMonths < 0) {
    ageYears--;
    ageMonths += 12;
  }


  yearOutput.textContent = ageYears;
  monthOutput.textContent = ageMonths;
  dayOutput.textContent = ageDays;
}



function validateInputs(day, month, year) {
  // Empty check
  if (!day || !month || !year) {
    alert('All fields are required');
    return false;
  }

  if (day.length > 2 || month.length > 2 || year.length > 4) {
    alert('Invalid input length');
    return false;
  }


  if (isNaN(day) || isNaN(month) || isNaN(year)) {
    alert('Only numbers allowed');
    return false;
  }

  const d = Number(day);
  const m = Number(month);
  const y = Number(year);


  if (d < 1 || d > 31 || m < 1 || m > 12 || y < 1900 || y > new Date().getFullYear()) {
    alert('Invalid date range');
    return false;
  }


  const testDate = new Date(y, m - 1, d);
  if (
    testDate.getFullYear() !== y ||
    testDate.getMonth() !== m - 1 ||
    testDate.getDate() !== d
  ) {
    alert('Invalid calendar date');
    return false;
  }

  // Future date check
  if (testDate > new Date()) {
    alert('Date cannot be in future');
    return false;
  }

  return true;
}