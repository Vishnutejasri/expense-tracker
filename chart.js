let expenseChart;

function updateChart(transactions) {
  const expenseData = {};

  transactions.forEach(t => {
    if (t.type === "expense") {
      expenseData[t.category] = (expenseData[t.category] || 0) + t.amount;
    }
  });

  const labels = Object.keys(expenseData);
  const data = Object.values(expenseData);

  if (expenseChart) {
    expenseChart.destroy();
  }

  expenseChart = new Chart(document.getElementById("expenseChart"), {
    type: "pie",
    data: {
      labels: labels,
      datasets: [{
        data: data
      }]
    }
  });
}