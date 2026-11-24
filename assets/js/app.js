const cl = console.log;

const stdForm = document.getElementById('stdForm');
const fnameControl = document.getElementById('fname');
const lnameControl = document.getElementById('lname');
const emailControl = document.getElementById('email');
const contactControl = document.getElementById('contact');
const student = document.getElementById('student')

let stdsArr = [
    {
    fname : "Riya",
    lname : "Deshmukh",
    email : "rd@gmail.com",
    contact : 5766788209,
    batch : 1,
    },

    {
    fname : "Nayana",
    lname : "Wagh",
    email : "nw@gmail.com",
    contact : 2893567285,
    batch : 2,  
    },

    {
    fname : "Nayan",
    lname : "Nole",
    email : "nanw@gmail.com",
    contact : 8945623056,
    batch : 3,  
    },

    {
    fname : "arya",
    lname : "Patil",
    email : "ap@gmail.com",
    contact : 7632418965,
    batch : 4,  
    }
];

function createTable (arr){
    let result = ' ';
   arr.forEach((std,i)=>{
    result += `<tr>
    <td>${i+1}</td>
    <td>${std.fname}</td>
    <td>${std.lname}</td>
    <td>${std.email}</td>
    <td>${std.contact}</td>
    <td>${std.batch}</td>
    <td>
        <i class="fa-solid fa-pen-to-square text-primary fa-2x" role="button"></i>
    </button>
    </td>

    <td>
    <i class="fa-solid fa-trash text-danger fa-2x" role="button"></i>
    </td>
    <tr>`;
   })

   student.innerHTML = result;
}

createTable(stdsArr);


function onStdAdd(eve){
    eve.preventDefault()

    let stdObj = {
        fname : fnameControl.value,
        lname : lnameControl.value,
        email : emailControl.value,
        contact : contactControl.value,
        batch : batchControl.value,
    }
    stdsArr.push(stdObj);// create API success
    createTable(stdsArr);
    stdForm.reset();
    
}

stdForm.addEventListener('submit',onStdAdd)