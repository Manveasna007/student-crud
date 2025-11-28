const SHEET_ID = "1S26LuAT5ivxq2kItg3Ic2B4DWoRMttufgHaBGDBiP7s";
const API_KEY = "AIzaSyBQSvLKNhyAmWWeri20Lr08qAeDobeXh2A";
const RANGE = "Students!A1:D1000";

const BASE_URL = `https://sheets.googleapis.com/v4/spreadsheets/${SHEET_ID}/values/${RANGE}`;

// ========== READ ==========
async function loadStudents() {
  const res = await fetch(`${BASE_URL}?key=${API_KEY}`);
  const data = await res.json();

  const rows = data.values || [];
  let html = "";

  for (let i = 1; i < rows.length; i++) {
    html += `
      <tr class="text-center">
        <td class="border p-2">${rows[i][0] || ""}</td>
        <td class="border p-2">${rows[i][1] || ""}</td>
        <td class="border p-2">${rows[i][2] || ""}</td>
        <td class="border p-2">${rows[i][3] || ""}</td>
      </tr>
    `;
  }

  document.getElementById("tableBody").innerHTML = html;
}

// ========== INSERT ==========
async function addStudent() {
  const body = { values: [[id.value, firstName.value, lastName.value, email.value]] };

  await fetch(`${BASE_URL}:append?valueInputOption=USER_ENTERED&key=${API_KEY}`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body)
  });

  loadStudents();
  alert("Added successfully!");
}

// ========== UPDATE ==========
async function updateStudent() {
  const row = Number(id.value) + 1;
  const url = `https://sheets.googleapis.com/v4/spreadsheets/${SHEET_ID}/values/Students!A${row}:D${row}?valueInputOption=USER_ENTERED&key=${API_KEY}`;

  const body = { values: [[id.value, firstName.value, lastName.value, email.value]] };

  await fetch(url, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body)
  });

  loadStudents();
  alert("Updated successfully!");
}

// ========== DELETE ==========
async function deleteStudent() {
  const row = Number(id.value) + 1;
  const url = `https://sheets.googleapis.com/v4/spreadsheets/${SHEET_ID}/values/Students!A${row}:D${row}:clear?key=${API_KEY}`;

  await fetch(url, { method: "POST" });

  loadStudents();
  alert("Deleted successfully!");
}

loadStudents();

