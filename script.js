const form = document.getElementById('search-form');
const areaInput = document.getElementById('area');
const budgetInput = document.getElementById('budget');
const result = document.getElementById('search-result');

form.addEventListener('submit', (event) => {
  event.preventDefault();

  const area = areaInput.value.trim();
  const budget = Number(budgetInput.value);

  if (!area || !budget) {
    result.textContent = 'Please enter a neighborhood and monthly budget.';
    return;
  }

  result.textContent = `Great choice. We'll send listings in ${area} up to $${budget.toLocaleString()} / month.`;
  form.reset();
});
