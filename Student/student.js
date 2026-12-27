let student = JSON.parse(localStorage.getItem("student")) || [];

let totalStudents = document.getElementById("totalStudents");
let studentForm = document.getElementById("studentForm");
let studentName = document.getElementById("studentName");
let studentClass = document.getElementById("studentClass");
let studentPhone = document.getElementById("studentPhone");
let studentEmail = document.getElementById("studentEmail");
let studentStatus = document.getElementById("studentStatus");
let studentAddress = document.getElementById("studentAddress");
// let studentAddress = document.getElementById('studentAddress');

totalStudents.innerText = student.length;

console.log(student.length);

studentForm.addEventListener("submit", function (event) {
  event.preventDefault();
  let studentName = document.getElementById("studentName").value;
  let studentClass = document.getElementById("studentClass").value;
  let studentPhone = document.getElementById("studentPhone").value;
  let studentEmail = document.getElementById("studentEmail").value;
  let studentStatus = document.getElementById("studentStatus").value;
  let studentAddress = document.getElementById("studentAddress").value;
  let NewStduent = {
    studentName: studentName,
    studentClass: studentClass,
    studentPhone: studentPhone,
    studentEmail: studentEmail,
    studentStatus: studentStatus,
    studentAddress: studentAddress,
  };

  student.push(NewStduent);

  console.log(NewStduent);
  studentForm.reset();
  localStorage.setItem("student", JSON.stringify(student));
  DisplayStd();
  alert("Student Successfully Added");
});

let studentsBody = document.getElementById("studentsBody");

function DisplayStd() {
  studentsBody.innerHTML = "";

  student.forEach(function (item, index) {
    studentsBody.innerHTML += `
      
       <tr>
            <td> ${index + 1} </td>
            <td>${item.studentName}</td>
            <td>${item.studentClass}</td>
            <td>${item.studentPhone}</td>
            <td>${item.studentStatus}</td>
            <td>${item.studentAddress}</td>
            <td>${item.studentEmail}</td>
       </tr>
    `;
  });
}
DisplayStd();
