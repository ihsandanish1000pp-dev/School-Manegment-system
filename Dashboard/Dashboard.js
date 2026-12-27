// alert('Dashboard Page')

let student = JSON.parse(localStorage.getItem("student")) || [];
let teacher = JSON.parse(localStorage.getItem("teacher")) || [];
let totalClass = JSON.parse(localStorage.getItem("totalclass")) || [];
let totalFee = JSON.parse(localStorage.getItem("totalFee")) || [];
let presentStd = JSON.parse(localStorage.getItem("presentStd")) || [];
let totalExam = JSON.parse(localStorage.getItem("totalExam")) || [];

let totalStudents = document.getElementById("totalStudents");
let totalTeachers = document.getElementById("totalTeachers");
let totalClasses = document.getElementById("totalClasses");
let totalFees = document.getElementById("totalFees");
let presentStudents = document.getElementById("presentStudents");
let totalExams = document.getElementById("totalExams");

totalStudents.innerText = student.length;
console.log(student);

totalTeachers.innerText = teacher.length;
console.log(teacher);

totalClasses.innerText = totalClass.length;
console.log(totalClass);

totalFees.innerText = totalFee.length;
console.log(totalFee);

presentStudents.innerText = presentStd.length;
console.log(presentStd);

totalExam.innerText = totalExam.length;
console.log(totalExam);

let recentStudentsBody = document.getElementById("recentStudentsBody");

recentStudentsBody.innerHTML = "";

student.forEach(function (item, index) {
  recentStudentsBody.innerHTML += `
    
        <tr>
            <td> ${index + 1} </td>
            <td> ${item.studentName} </td>
            <td>${item.studentClass}</td>
            <td>${item.studentPhone}</td>
            <td>${item.studentStatus}</td>
        </tr>
    `;
});

let teachersBody = document.getElementById("teachersBody");

teachersBody.innerHTML = "";

teacher.forEach(function (item, index) {
  teachersBody.innerHTML += `
   
        <tr> 
          <td> ${index + 1} </td>
          <td> ${item.teacherName} </td>
          <td> ${item.teacherSubject} </td>
          <td> ${item.teacherPhone} </td>
          <td> ${item.teacherEmail} </td>
          <td> ${item.teacherStatus} </td>
          <td> ${item.teacherAddress}</td>
        </tr>
  `;
});

let feesBody = document.getElementById("feesBody");

feesBody.innerHTML = "";

totalFee.forEach(function (item, index) {
  feesBody.innerHTML += `
    <tr>
            <td>${index + 1}</td>
    <td>${item.studentName}</td>
    <td>${item.className}</td>
    <td>${item.TotalFee}</td>
    <td>${item.paidFee}</td>
    <td>${item.remainingFee}</td>
    <td>${item.paymentDate}</td>
            
    </tr>
  
  `;
});
