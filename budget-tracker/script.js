let arr = JSON.parse(localStorage.getItem("budget")) || [];
let chart;

function render() {
  let list = document.getElementById("list");

  let inc = 0;
  let exp = 0;

  list.innerHTML = "";

  for (let i = 0; i < arr.length; i++) {
    let t = arr[i];

    let li = document.createElement("li");

    li.innerHTML = `
      <div>
        <strong>${t.text}</strong><br>
        <small>${t.cat} • ${t.type}</small><br>
        <small>📅 ${t.date}</small>
      </div>
      <div>
        ₹${t.amt}
        <button onclick="del(${i})">✖</button>
      </div>
    `;

    list.appendChild(li);

    if (t.type === "income") {
      inc += Number(t.amt);
    } else {
      exp += Number(t.amt);
    }
  }

  document.getElementById("inc").innerText = inc;
  document.getElementById("exp").innerText = exp;
  document.getElementById("bal").innerText = inc - exp;

  drawChart(inc, exp);
}

// add transaction
function add() {
  let text = document.getElementById("text").value;
  let amt = document.getElementById("amt").value;
  let type = document.getElementById("type").value;
  let cat = document.getElementById("cat").value;
  let date = document.getElementById("date").value;

  if (text === "" || amt === "" || date === "") {
    alert("please fill all fields");
    return;
  }

  let obj = {
    text: text,
    amt: amt,
    type: type,
    cat: cat,
    date: date
  };

  arr.push(obj);

  localStorage.setItem("budget", JSON.stringify(arr));

  render();

  document.getElementById("text").value = "";
  document.getElementById("amt").value = "";
  document.getElementById("date").value = "";
}

// delete transaction
function del(i) {
  arr.splice(i, 1);
  localStorage.setItem("budget", JSON.stringify(arr));
  render();
}

// chart
function drawChart(inc, exp) {
  let ctx = document.getElementById("chart");

  if (chart) {
    chart.destroy();
  }

  chart = new Chart(ctx, {
    type: "pie",
    data: {
      labels: ["Income", "Expense"],
      datasets: [{
        data: [inc, exp]
      }]
    }
  });
}

// initial load
render();