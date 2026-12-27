let totalFee = JSON.parse(localStorage.getItem("totalFee")) || [];

let feesForm = document.getElementById("feesForm");

let studentName = document.getElementById("studentName");

let className = document.getElementById("className");

let TotalFee = document.getElementById("TotalFee");

let paidFee = document.getElementById("paidFee");

let paymentDate = document.getElementById("paymentDate");

let remainingFee = document.getElementById("remainingFee");

feesForm.addEventListener("submit", function (event) {
  event.preventDefault();
  let studentName = document.getElementById("studentName").value;
  let className = document.getElementById("className").value;
  let TotalFee = document.getElementById("TotalFee").value;
  let paidFee = document.getElementById("paidFee").value;
  let paymentDate = document.getElementById("paymentDate").value;
  // let remainingFee = document.getElementById("remainingFee").value;

  let NewFee = {
    studentName: studentName,
    className: className,
    TotalFee: TotalFee,
    paidFee: paidFee,
    paymentDate: paymentDate,
    remainingFee: Number(TotalFee) - Number(paidFee),
  };

  totalFee.push(NewFee);
  console.log(NewFee);
  feeDisplay();
  localStorage.setItem("totalFee", JSON.stringify(totalFee));
  feesForm.reset();
});

let feesBody = document.getElementById("feesBody");
function feeDisplay() {
  feesBody.innerHTML = "";
  totalFee.forEach(function (item, index) {
    // let remainingFee = Number(item.TotalFee) - Number(item.paidFee);
    feesBody.innerHTML += `
         
            <tr>
                 <td> ${index + 1}</td>
                 <td> ${item.studentName}</td>
                 <td> ${item.className}</td>
                 <td> ${item.TotalFee}</td>
                 <td> ${item.paidFee}</td>
                 <td>${item.remainingFee}</td>
                 <td> ${item.paymentDate}</td>
                 
            </tr>
          
        `;
  });
}

feeDisplay();
