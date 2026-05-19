let leaveRequests =
JSON.parse(localStorage.getItem("leaveData")) || [];

displayData();

document
.getElementById("leaveForm")
.addEventListener("submit", addLeave);

function addLeave(e){

e.preventDefault();

let employee={

id:document.getElementById("empId").value,

name:document.getElementById("empName").value,

type:document.getElementById("leaveType").value,

from:document.getElementById("fromDate").value,

to:document.getElementById("toDate").value

};

leaveRequests.push(employee);

saveData();

displayData();

document
.getElementById("leaveForm")
.reset();

}

function displayData(){

let table=
document.getElementById("leaveTable");

table.innerHTML="";

leaveRequests.forEach((leave,index)=>{

table.innerHTML +=

`<tr>

<td>${leave.id}</td>

<td>${leave.name}</td>

<td>${leave.type}</td>

<td>${leave.from}</td>

<td>${leave.to}</td>

<td>

<button
class="deleteBtn"
onclick="deleteLeave(${index})">

Delete

</button>

</td>

</tr>`;

});

}

function deleteLeave(index){

if(confirm("Delete this request?")){

leaveRequests.splice(index,1);

saveData();

displayData();

}

}

function saveData(){

localStorage.setItem(

"leaveData",
JSON.stringify(leaveRequests)

);

}