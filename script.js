let transactions = JSON.parse(localStorage.getItem('transactions')) || [];

const amountInput = document.getElementById('amount');
const typeSelect = document.getElementById('type');
const categorySelect = document.getElementById('category');
const dateInput = document.getElementById('date');
const addBtn = document.getElementById('addBtn');
const transactionList = document.getElementById('transactionList');
const totalIncomeEl = document.getElementById('totalIncome');
const totalExpenseEl = document.getElementById('totalExpense');
const balanceEl = document.getElementById('balance');

dateInput.valueAsDate = new Date();

addBtn.addEventListener('click', addTransaction);

function addTransaction() {
  const amount = parseFloat(amountInput.value);
  const type = typeSelect.value;
  const category = categorySelect.value;
  const date = dateInput.value;

  if (!amount || amount <= 0 || !date) {
    alert('Please enter valid amount and date');
    return;
  }

  const transaction = {
    id: Date.now(),
    amount,
    type,
    category,
    date
  };

  transactions.push(transaction);
  saveToLocalStorage();
  updateUI();
  
  amountInput.value = '';
  dateInput.valueAsDate = new Date();
}

function deleteTransaction(id) {
  transactions = transactions.filter(t => t.id !== id);
  saveToLocalStorage();
  updateUI();
}

function saveToLocalStorage() {
  localStorage.setItem('transactions', JSON.stringify(transactions));
}

function updateUI() {
  displayTransactions();
  updateSummary();
  updateChart();
}

function displayTransactions() {
  transactionList.innerHTML = '';
  
  transactions.slice().reverse().forEach(t => {
    const div = document.createElement('div');
    div.className = `transaction ${t.type}`;
    div.innerHTML = `
      <div class="transaction-info">
        <div class="transaction-amount">${t.type === 'income' ? '+' : '-'}₹${t.amount.toFixed(2)}</div>
        <div class="transaction-category">${t.category}</div>
        <div class="transaction-date">${new Date(t.date).toLocaleDateString()}</div>
      </div>
      <button class="delete-btn" onclick="deleteTransaction(${t.id})">Delete</button>
    `;
    transactionList.appendChild(div);
  });
}

function updateSummary() {
  const income = transactions
    .filter(t => t.type === 'income')
    .reduce((sum, t) => sum + t.amount, 0);
  
  const expense = transactions
    .filter(t => t.type === 'expense')
    .reduce((sum, t) => sum + t.amount, 0);
  
  const balance = income - expense;

  totalIncomeEl.textContent = `₹${income.toFixed(2)}`;
  totalExpenseEl.textContent = `₹${expense.toFixed(2)}`;
  balanceEl.textContent = `₹${balance.toFixed(2)}`;
}

updateUI();
