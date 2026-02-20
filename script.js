let emiChart; // Global chart variable

function calculateLoan() {

  const loanAmount = parseFloat(document.getElementById("loanAmount").value);
  const annualInterestRate = parseFloat(document.getElementById("interestRate").value);
  const loanTenureYears = parseFloat(document.getElementById("loanTenure").value);

  if (!loanAmount || !annualInterestRate || !loanTenureYears) {
    alert("Please fill all fields correctly!");
    return;
  }

  const monthlyInterestRate = annualInterestRate / 100 / 12;
  const numberOfMonths = loanTenureYears * 12;

  const emi = (loanAmount * monthlyInterestRate * Math.pow(1 + monthlyInterestRate, numberOfMonths)) /
              (Math.pow(1 + monthlyInterestRate, numberOfMonths) - 1);

  const totalPayment = emi * numberOfMonths;
  const totalInterest = totalPayment - loanAmount;

  document.getElementById("emi").innerText = emi.toFixed(2);
  document.getElementById("totalPayment").innerText = totalPayment.toFixed(2);
  document.getElementById("totalInterest").innerText = totalInterest.toFixed(2);

  // -------------------------------
  // Pie Chart
  // -------------------------------
  const ctx = document.getElementById('emiChart').getContext('2d');

  if (emiChart) {
    emiChart.destroy(); // Destroy previous chart if exists
  }

  emiChart = new Chart(ctx, {
    type: 'doughnut',
    data: {
      labels: ['Principal', 'Interest'],
      datasets: [{
        data: [loanAmount, totalInterest],
        backgroundColor: ['#4e73df', '#1cc88a'],
      }]
    },
    options: {
      responsive: true,
      plugins: {
        legend: { position: 'bottom' },
        title: {
          display: true,
          text: 'Loan Payment Breakdown'
        }
      }
    }
  });
}
