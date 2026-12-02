function validateScore(value, label) {
  if (value === "" || value === null || value === undefined || isNaN(Number(value))) {
    throw new Error("حقل " + label + " فارغ أو غير صالح");
  }
  var num = Number(value);
  if (num < 0 || num > 100) {
    throw new Error(label + " يجب أن تكون بين 0 و 100");
  }
  return num;
}

class Student {
  constructor(name, grade1, grade2, grade3, grade4, attendance) {
    this.name = name;
    this.grade1 = grade1;
    this.grade2 = grade2;
    this.grade3 = grade3;
    this.grade4 = grade4;
    this.attendance = attendance;
  }

  get name() { return this._name; }
  set name(value) {
    if (typeof value !== "string" || value.trim() === "") {
      throw new Error("اسم الطالب مطلوب");
    }
    this._name = value.trim();
  }

  get grade1() { return this._grade1; }
  set grade1(value) { this._grade1 = validateScore(value, "درجة المادة الأولى"); }

  get grade2() { return this._grade2; }
  set grade2(value) { this._grade2 = validateScore(value, "درجة المادة الثانية"); }

  get grade3() { return this._grade3; }
  set grade3(value) { this._grade3 = validateScore(value, "درجة المادة الثالثة"); }

  get grade4() { return this._grade4; }
  set grade4(value) { this._grade4 = validateScore(value, "درجة المادة الرابعة"); }

  get attendance() { return this._attendance; }
  set attendance(value) { this._attendance = validateScore(value, "نسبة الحضور"); }

  get average() {
    return (this._grade1 + this._grade2 + this._grade3 + this._grade4) / 4;
  }
}

var studentsList = [];

var nameInput = document.getElementById("studentName");
var grade1Input = document.getElementById("grade1");
var grade2Input = document.getElementById("grade2");
var grade3Input = document.getElementById("grade3");
var grade4Input = document.getElementById("grade4");
var attendanceInput = document.getElementById("attendance");
var addBtn = document.getElementById("addBtn");
var mercyBtn = document.getElementById("mercyBtn");
var errorBox = document.getElementById("errorBox");
var studentsBox = document.getElementById("studentsBox");
var reportBox = document.getElementById("reportBox");

function escapeHtml(text) {
  var div = document.createElement("div");
  div.textContent = text;
  return div.innerHTML;
}

function renderStudents() {
  var items = studentsList.map(function (s) {
    return '<li class="list-group-item">' + escapeHtml(s.name) + " - المتوسط: " + s.average.toFixed(2) + "</li>";
  }).join("");
  studentsBox.innerHTML = '<ul class="list-group">' + items + "</ul>";
}

addBtn.onclick = function () {
  try {
    errorBox.textContent = "";
    var student = new Student(
      nameInput.value,
      grade1Input.value,
      grade2Input.value,
      grade3Input.value,
      grade4Input.value,
      attendanceInput.value
    );
    studentsList.push(student);
    renderStudents();
    nameInput.value = "";
    grade1Input.value = "";
    grade2Input.value = "";
    grade3Input.value = "";
    grade4Input.value = "";
    attendanceInput.value = "";
  } catch (error) {
    errorBox.textContent = error.message;
  }
};

mercyBtn.onclick = function () {
  var failing = studentsList.filter(function (s) { return s.average >= 40 && s.average <= 49; });
  var adjusted = failing.map(function (s) {
    return { name: s.name, newAverage: s.average + 5 };
  });
  var total = adjusted.reduce(function (sum, s) { return sum + s.newAverage; }, 0);
  var overall = adjusted.length > 0 ? total / adjusted.length : 0;
  if (adjusted.length === 0) {
    reportBox.innerHTML = '<p class="mb-0">لا يوجد طلاب متعثرون (متوسطهم بين 40 و 49).</p>';
    return;
  }
  var names = adjusted.map(function (s) {
    return "<li>" + escapeHtml(s.name) + " (" + s.newAverage.toFixed(2) + ")</li>";
  }).join("");
  reportBox.innerHTML =
    "<p>عدد الطلاب المتعثرين: <strong>" + adjusted.length + "</strong></p>" +
    "<p>الأسماء:</p>" +
    "<ul>" + names + "</ul>" +
    "<p>المتوسط العام بعد الرأفة: <strong>" + overall.toFixed(2) + "</strong></p>";
};
