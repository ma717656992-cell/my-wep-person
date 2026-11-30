// ======================================
// 1. Dark Mode (الوضع الليلي)
// ======================================

const themeToggle = document.getElementById("themeToggle");

themeToggle.addEventListener("click", function () {
    document.body.classList.toggle("dark-mode");

    if (document.body.classList.contains("dark-mode")) {
        themeToggle.textContent = "🌙 Dark";
    } else {
        themeToggle.textContent = "☀️ Light";
    }
});


// ======================================
// 2. Project Filter (فلترة المشاريع)
// ======================================

const filterButtons = document.querySelectorAll(".filter-btn");
const projectItems = document.querySelectorAll(".project-item");
const noProjects = document.getElementById("noProjects");

filterButtons.forEach(function (button) {

    button.addEventListener("click", function () {

        filterButtons.forEach(function (btn) {
            btn.classList.remove("active");
        });

        button.classList.add("active");

        const filterValue = button.getAttribute("data-filter");
        let visibleCount = 0;

        projectItems.forEach(function (project) {

            const category = project.getAttribute("data-category");

            if (filterValue === "all" || category === filterValue) {
                project.style.display = "";
                visibleCount++;
            } else {
                project.style.display = "none";
            }

        });

        if (noProjects) {
            noProjects.style.display = visibleCount === 0 ? "" : "none";
        }

    });

});


// ======================================
// 3. Project Details Modal
//    (عرض تفاصيل المشاريع)
// ======================================

const projectModal = document.getElementById("projectModal");
const projectModalTitle = document.getElementById("projectModalTitle");
const projectModalDescription = document.getElementById("projectModalDescription");

const projectDetailsButtons = document.querySelectorAll(".project-details");

projectDetailsButtons.forEach(function (button) {

    button.addEventListener("click", function () {

        const title = button.getAttribute("data-title");
        const description = button.getAttribute("data-description");

        projectModalTitle.textContent = title;
        projectModalDescription.textContent = description;

        const modal = bootstrap.Modal.getOrCreateInstance(projectModal);
        modal.show();

    });

});


// ======================================
// 4. Contact Form Validation
//    (التحقق من نموذج التواصل)
// ======================================

const contactForm = document.getElementById("contactForm");

const fullname = document.getElementById("fullname");
const email = document.getElementById("email");
const subject = document.getElementById("subject");
const message = document.getElementById("message");

const nameError = document.getElementById("nameError");
const emailError = document.getElementById("emailError");
const subjectError = document.getElementById("subjectError");
const messageError = document.getElementById("messageError");

const formSuccess = document.getElementById("formSuccess");

contactForm.addEventListener("submit", function (event) {

    event.preventDefault();

    let isValid = true;

    // Name Validation
    if (fullname.value.trim() === "") {
        nameError.textContent = "Please enter your name.";
        fullname.classList.add("is-invalid");
        isValid = false;
    } else {
        nameError.textContent = "";
        fullname.classList.remove("is-invalid");
        fullname.classList.add("is-valid");
    }

    // Email Validation
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(email.value.trim())) {
        emailError.textContent = "Please enter a valid email.";
        email.classList.add("is-invalid");
        isValid = false;
    } else {
        emailError.textContent = "";
        email.classList.remove("is-invalid");
        email.classList.add("is-valid");
    }

    // Subject Validation
    if (subject.value.trim() === "") {
        subjectError.textContent = "Please enter a subject.";
        subject.classList.add("is-invalid");
        isValid = false;
    } else {
        subjectError.textContent = "";
        subject.classList.remove("is-invalid");
        subject.classList.add("is-valid");
    }

    // Message Validation
    if (message.value.trim() === "") {
        messageError.textContent = "Please enter your message.";
        message.classList.add("is-invalid");
        isValid = false;
    } else {
        messageError.textContent = "";
        message.classList.remove("is-invalid");
        message.classList.add("is-valid");
    }

    // Success Message
    if (isValid) {
        formSuccess.textContent = "Your message has been sent successfully!";

        contactForm.reset();

        fullname.classList.remove("is-valid");
        email.classList.remove("is-valid");
        subject.classList.remove("is-valid");
        message.classList.remove("is-valid");
    } else {
        formSuccess.textContent = "";
    }

});


// ======================================
// 5. Clear Validation While Typing
//    (مسح الخطأ عند الكتابة)
// ======================================

const formInputs = [fullname, email, subject, message];

const errorElements = {
    fullname: nameError,
    email: emailError,
    subject: subjectError,
    message: messageError
};

formInputs.forEach(function (input) {

    input.addEventListener("input", function () {

        input.classList.remove("is-invalid", "is-valid");

        errorElements[input.id].textContent = "";

        formSuccess.textContent = "";

    });

});