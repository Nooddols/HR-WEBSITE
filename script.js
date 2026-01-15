
const GOOGLE_SCRIPT_URL = "https://script.google.com/macros/s/AKfycbyjmeBs1UvSW4rIXVmYURtMY-TaxlxxX1sm9VYBqbLCfA6-bgbwo4vYkqIOjf8fyoZ6Fg/exec";

// Load dashboard data
async function loadDashboard() {
  const res = await fetch(GOOGLE_SCRIPT_URL + "?read=1");
  const data = await res.json();

  document.getElementById("empCount").innerText = data.employees.length;
  document.getElementById("invCount").innerText = data.inventory.length;

  new Chart(document.getElementById("chart1"), {
    type: "bar",
    data: {
      labels: ["Employees", "Inventory"],
      datasets: [{
        data: [data.employees.length, data.inventory.length]
      }]
    }
  });
}

loadDashboard();

// Download report
function downloadReport() {
  window.open(GOOGLE_SCRIPT_URL + "?download=1");
}

// Modal helpers
function openModal(id) { document.getElementById(id).style.display = "flex"; }
function closeModal(id) { document.getElementById(id).style.display = "none"; }

// Edit & Save Employee
async function saveEmployee() {
  const row = document.getElementById("empRow").value;

  await fetch(GOOGLE_SCRIPT_URL, {
    method: "POST",
    body: JSON.stringify({
      action: "edit_employee",
      row,
      name: document.getElementById("empName").value,
      position: document.getElementById("empPos").value,
      department: document.getElementById("empDept").value
    })
  });

  closeModal("employeeModal");
  loadDashboard();
}

// Edit & Save Inventory
async function saveInventory() {
  const row = document.getElementById("invRow").value;

  await fetch(GOOGLE_SCRIPT_URL, {
    method: "POST",
    body: JSON.stringify({
      action: "edit_inventory",
      row,
      name: document.getElementById("invName").value,
      quantity: document.getElementById("invQty").value,
      description: document.getElementById("invDesc").value
    })
  });

  closeModal("inventoryModal");
  loadDashboard();
}
