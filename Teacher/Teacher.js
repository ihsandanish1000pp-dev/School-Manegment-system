// alert('Teacher Page')

let teacher = JSON.parse(localStorage.getItem("teacher")) || [];

let teacherForm = document.getElementById("teacherForm");

let teacherName = document.getElementById("teacherName");

let teacherSubject = document.getElementById("teacherSubject");

let teacherPhone = document.getElementById("teacherPhone");

let teacherEmail = document.getElementById("teacherEmail");

let teacherStatus = document.getElementById("teacherStatus");

let teacherAddress = document.getElementById("teacherAddress");

teacherForm.addEventListener("submit", function (event) {
  event.preventDefault();
  let teacherName = document.getElementById("teacherName").value;
  let teacherSubject = document.getElementById("teacherSubject").value;
  let teacherPhone = document.getElementById("teacherPhone").value;
  let teacherEmail = document.getElementById("teacherEmail").vlaue;
  let teacherStatus = document.getElementById("teacherStatus").value;
  let teacherAddress = document.getElementById("teacherAddress").value;

  let NewTeacher = {
    teacherName: teacherName,
    teacherSubject: teacherSubject,
    teacherPhone: teacherPhone,
    teacherEmail: teacherEmail,
    teacherStatus: teacherStatus,
    teacherAddress: teacherAddress,
  };

  teacher.push(NewTeacher);
  console.log(NewTeacher);
  teacherForm.reset();
  localStorage.setItem("teacher", JSON.stringify(teacher));
});

