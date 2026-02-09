const data = JSON.parse(localStorage.getItem("ratings"));

const tbody = document.getElementById("data");

if (data) {
  Object.keys(data).forEach(key => {
    const tr = document.createElement("tr");

    const td1 = document.createElement("td");
    td1.innerText = key;

    const td2 = document.createElement("td");
    td2.innerText = "⭐ ".repeat(data[key]) + ` (${data[key]}/5)`;

    tr.appendChild(td1);
    tr.appendChild(td2);
    tbody.appendChild(tr);
  });
}
