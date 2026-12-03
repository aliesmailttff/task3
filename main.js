(function () {
  var base = [
    { name: "علي اسماعيل توفيق اسماعيل", id: "2301083", avg: 90 }
  ];
  var form = document.getElementById("studentForm");
  var nameInput = document.getElementById("studentName");
  var idInput = document.getElementById("studentId");
  var avgInput = document.getElementById("studentAvg");
  var errorBox = document.getElementById("errorBox");
  var allBody = document.getElementById("allBody");

  var students = base.slice();

  function fmt(n) {
    return String(Math.round(n * 100) / 100);
  }

  function addRow(values) {
    var tr = document.createElement("tr");
    values.forEach(function (v) {
      var td = document.createElement("td");
      td.textContent = v;
      tr.appendChild(td);
    });
    allBody.appendChild(tr);
  }

  function render() {
    allBody.innerHTML = "";
    students.forEach(function (s) {
      addRow([s.name, s.id, fmt(s.avg)]);
    });
  }

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    var id = idInput.value.trim();
    var raw = avgInput.value.trim();
    var avg = Number(raw);
    errorBox.textContent = "";
    if (id === "") {
      errorBox.textContent = "ادخل رقم الطالب";
      return;
    }
    if (raw === "" || isNaN(avg) || avg < 0 || avg > 100) {
      errorBox.textContent = "ادخل متوسط صحيح من 0 إلى 100";
      return;
    }
    if (students.some(function (s) { return s.id === id; })) {
      errorBox.textContent = "رقم الطالب موجود بالفعل";
      return;
    }
    students.push({ name: nameInput.value.trim(), id: id, avg: avg });
    nameInput.value = "";
    idInput.value = "";
    avgInput.value = "";
    idInput.focus();
    render();
  });

  render();
})();
