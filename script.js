
let students = [];

const form = document.querySelector("#studentForm");

const nameInput = document.querySelector("#name");

const emailInput = document.querySelector("#email");

const ageInput = document.querySelector("#age");

const message = document.querySelector("#message");

const studentList = document.querySelector("#studentList");


form.addEventListener("submit", function(event) {

    event.preventDefault();

    const name = nameInput.value.trim();

    const email = emailInput.value.trim();

    const age = Number(ageInput.value);



    if (name === "") {
        message.textContent = "Please enter your name.";
        message.style.color = "red";
        return;
    }

    if (email === "") {
        message.textContent = "Please enter your email.";
        message.style.color = "red";
        return;
    }

    if (age < 18 || age > 100) {
        message.textContent = "Age must be between 18 and 100.";
        message.style.color = "red";
        return;
    }

   
    const student = {
        name: name,
        email: email,
        age: age
    };


    students.push(student);

   
    message.textContent = "Student registered successfully!";
    message.style.color = "green";



    displayStudents();


    form.reset();
});



function displayStudents() {

    studentList.innerHTML = "";


   
    students.forEach(function(student) {

        const li = document.createElement("li");

        li.textContent =
            `${student.name} - ${student.email} - ${student.age}`;

        studentList.appendChild(li);
    });
}
