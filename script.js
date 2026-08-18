/* =====================================================
   DATA
===================================================== */

let currentStudent =
    JSON.parse(
        localStorage.getItem("currentStudent")
    ) || null;

let selectedRating = 0;


/* =====================================================
   HELPERS
===================================================== */

function getStudents() {

    return JSON.parse(
        localStorage.getItem("students") || "[]"
    );

}


function saveStudents(students) {

    localStorage.setItem(
        "students",
        JSON.stringify(students)
    );

}


function getFeedbacks() {

    return JSON.parse(
        localStorage.getItem("feedbacks") || "[]"
    );

}


function saveFeedbacks(feedbacks) {

    localStorage.setItem(
        "feedbacks",
        JSON.stringify(feedbacks)
    );

}


/* =====================================================
   SCREEN CONTROL
===================================================== */

function hideEverything() {

    document
        .querySelectorAll(".screen, .dashboard")
        .forEach(element => {

            element.classList.add("hidden");

        });

}


function showLogin() {

    hideEverything();

    document
        .getElementById("loginScreen")
        .classList.remove("hidden");

    showStudentLogin();

}


function showRegister() {

    hideEverything();

    document
        .getElementById("registerScreen")
        .classList.remove("hidden");

}


function showStudentLogin() {

    document
        .getElementById("studentLogin")
        .classList.remove("hidden");

    document
        .getElementById("adminLogin")
        .classList.add("hidden");

    document
        .getElementById("studentTab")
        .classList.add("active");

    document
        .getElementById("adminTab")
        .classList.remove("active");

}


function showAdminLogin() {

    document
        .getElementById("studentLogin")
        .classList.add("hidden");

    document
        .getElementById("adminLogin")
        .classList.remove("hidden");

    document
        .getElementById("studentTab")
        .classList.remove("active");

    document
        .getElementById("adminTab")
        .classList.add("active");

}


/* =====================================================
   REGISTRATION
===================================================== */

function registerStudent() {

    const name =
        document.getElementById("regName").value.trim();

    const regNo =
        document.getElementById("regNo").value.trim();

    const department =
        document.getElementById("regDepartment").value;

    const email =
        document.getElementById("regEmail").value.trim();

    const password =
        document.getElementById("regPassword").value;

    const confirm =
        document.getElementById("regConfirm").value;


    if (
        !name ||
        !regNo ||
        !department ||
        !email ||
        !password ||
        !confirm
    ) {

        alert("Please fill all fields.");

        return;

    }


    if (password !== confirm) {

        alert("Passwords do not match.");

        return;

    }


    let students = getStudents();


    if (
        students.some(
            student =>
                student.email.toLowerCase()
                === email.toLowerCase()
        )
    ) {

        alert("This email is already registered.");

        return;

    }


    const student = {

        id: Date.now(),

        name: name,

        regno: regNo,

        department: department,

        email: email,

        password: password

    };


    students.push(student);

    saveStudents(students);


    alert(
        "Registration successful! Please login."
    );


    document.getElementById("regName").value = "";
    document.getElementById("regNo").value = "";
    document.getElementById("regDepartment").value = "";
    document.getElementById("regEmail").value = "";
    document.getElementById("regPassword").value = "";
    document.getElementById("regConfirm").value = "";


    showLogin();

}


/* =====================================================
   STUDENT LOGIN
===================================================== */

function studentLogin() {

    const email =
        document
            .getElementById("studentEmail")
            .value
            .trim();

    const password =
        document
            .getElementById("studentPassword")
            .value;


    let students = getStudents();


    let student =
        students.find(
            item =>
                item.email.toLowerCase()
                === email.toLowerCase()
                &&
                item.password === password
        );


    /*
       Demo account so the application
       can be tested immediately.
    */

    if (
        !student
        &&
        email === "student@gmail.com"
        &&
        password === "student123"
    ) {

        student = {

            id: 1,

            name: "Demo Student",

            regno: "2026IT001",

            department: "Information Technology",

            email: "student@gmail.com",

            password: "student123"

        };

    }


    if (!student) {

        alert(
            "Invalid student email or password."
        );

        return;

    }


    currentStudent = student;


    localStorage.setItem(
        "currentStudent",
        JSON.stringify(student)
    );


    openStudentDashboard();

}


/* =====================================================
   ADMIN LOGIN
===================================================== */

function adminLogin() {

    const email =
        document
            .getElementById("adminEmail")
            .value
            .trim();

    const password =
        document
            .getElementById("adminPassword")
            .value;


    if (
        email !== "admin@gmail.com"
        ||
        password !== "admin123"
    ) {

        alert(
            "Invalid admin credentials."
        );

        return;

    }


    openAdminDashboard();

}


/* =====================================================
   STUDENT DASHBOARD
===================================================== */

function openStudentDashboard() {

    hideEverything();

    document
        .getElementById("studentDashboard")
        .classList.remove("hidden");


    updateStudentUI();

    showStudentHome();

}


function updateStudentUI() {

    if (!currentStudent) {
        return;
    }


    document.getElementById(
        "welcomeStudent"
    ).textContent =
        "Good Morning, "
        + currentStudent.name
        + "! 👋";


    document.getElementById(
        "topStudentName"
    ).textContent =
        currentStudent.name;


    document.getElementById(
        "homeName"
    ).textContent =
        currentStudent.name;


    document.getElementById(
        "homeDepartment"
    ).textContent =
        currentStudent.department;


    document.getElementById(
        "avatar"
    ).textContent =
        currentStudent.name
            .charAt(0)
            .toUpperCase();


    document.getElementById(
        "feedbackName"
    ).value =
        currentStudent.name;


    document.getElementById(
        "feedbackReg"
    ).value =
        currentStudent.regno;


    updateStudentRecent();

}


/* =====================================================
   STUDENT HOME
===================================================== */

function hideStudentPages() {

    document
        .getElementById("studentHome")
        .classList.add("hidden");

    document
        .getElementById("studentFeedback")
        .classList.add("hidden");

    document
        .getElementById("studentMyFeedback")
        .classList.add("hidden");

}


function showStudentHome() {

    hideStudentPages();

    document
        .getElementById("studentHome")
        .classList.remove("hidden");

    updateStudentUI();

}


/* =====================================================
   FEEDBACK FORM
===================================================== */

function showFeedbackForm() {

    hideStudentPages();

    document
        .getElementById("studentFeedback")
        .classList.remove("hidden");


    document.getElementById(
        "feedbackName"
    ).value =
        currentStudent.name;


    document.getElementById(
        "feedbackReg"
    ).value =
        currentStudent.regno;

}


function selectRating(rating) {

    selectedRating = rating;


    for (
        let i = 1;
        i <= 5;
        i++
    ) {

        const star =
            document.getElementById(
                "star" + i
            );


        if (i <= rating) {

            star.classList.add(
                "selected"
            );

        } else {

            star.classList.remove(
                "selected"
            );

        }

    }


    document.getElementById(
        "ratingText"
    ).textContent =
        "Selected Rating: "
        + rating
        + " / 5";

}


/* =====================================================
   SUBMIT FEEDBACK
===================================================== */

function submitFeedback() {

    const subject =
        document
            .getElementById("feedbackSubject")
            .value;

    const faculty =
        document
            .getElementById("feedbackFaculty")
            .value;

    const comments =
        document
            .getElementById("feedbackComments")
            .value
            .trim();


    if (!subject) {

        alert(
            "Please select a subject."
        );

        return;

    }


    if (!faculty) {

        alert(
            "Please select a faculty."
        );

        return;

    }


    if (selectedRating === 0) {

        alert(
            "Please select a rating."
        );

        return;

    }


    if (!comments) {

        alert(
            "Please enter your comments."
        );

        return;

    }


    const feedback = {

        id: Date.now(),

        studentName:
            currentStudent.name,

        regno:
            currentStudent.regno,

        department:
            currentStudent.department,

        subject:
            subject,

        faculty:
            faculty,

        rating:
            selectedRating,

        comments:
            comments,

        date:
            new Date().toLocaleDateString()

    };


    let feedbacks = getFeedbacks();

    feedbacks.push(feedback);

    saveFeedbacks(feedbacks);


    alert(
        "Feedback submitted successfully!"
    );


    resetFeedbackForm();

    showMyFeedback();

}


function resetFeedbackForm() {

    document.getElementById(
        "feedbackSubject"
    ).value = "";


    document.getElementById(
        "feedbackFaculty"
    ).value = "";


    document.getElementById(
        "feedbackComments"
    ).value = "";


    selectedRating = 0;


    for (
        let i = 1;
        i <= 5;
        i++
    ) {

        document
            .getElementById(
                "star" + i
            )
            .classList.remove(
                "selected"
            );

    }


    document.getElementById(
        "ratingText"
    ).textContent =
        "Select a rating";

}


/* =====================================================
   MY FEEDBACK
===================================================== */

function showMyFeedback() {

    hideStudentPages();

    document
        .getElementById("studentMyFeedback")
        .classList.remove("hidden");


    renderMyFeedback();

}


function renderMyFeedback() {

    const container =
        document.getElementById(
            "myFeedbackList"
        );


    const feedbacks =
        getFeedbacks().filter(
            item =>
                item.regno
                === currentStudent.regno
        );


    if (feedbacks.length === 0) {

        container.innerHTML = `
            <div class="empty-state">
                No feedback submitted yet.
            </div>
        `;

        return;

    }


    container.innerHTML =
        feedbacks
            .reverse()
            .map(
                (feedback, index) => {

                    return `

                    <div class="feedback-item">

                        <div class="feedback-item-header">

                            <h3>
                                ${feedback.subject}
                            </h3>

                            <div class="feedback-rating">
                                ${getStars(feedback.rating)}
                            </div>

                        </div>

                        <p>
                            <b>Faculty:</b>
                            ${feedback.faculty}
                        </p>

                        <p>
                            <b>Rating:</b>
                            ${feedback.rating}/5
                        </p>

                        <p>
                            <b>Comments:</b>
                            ${feedback.comments}
                        </p>

                        <p>
                            <b>Date:</b>
                            ${feedback.date}
                        </p>

                    </div>

                    `;

                }
            )
            .join("");

}


function updateStudentRecent() {

    const container =
        document.getElementById(
            "studentRecent"
        );


    if (!currentStudent) {
        return;
    }


    const feedbacks =
        getFeedbacks().filter(
            item =>
                item.regno
                === currentStudent.regno
        );


    const latest =
        feedbacks.slice(-3).reverse();


    if (latest.length === 0) {

        container.innerHTML = `
            <div class="empty-state">
                No feedback submitted yet.
            </div>
        `;

        return;

    }


    container.innerHTML =
        latest
            .map(
                item => `

                <div class="feedback-item">

                    <div class="feedback-item-header">

                        <h3>
                            ${item.subject}
                        </h3>

                        <div class="feedback-rating">
                            ${getStars(item.rating)}
                        </div>

                    </div>

                    <p>
                        ${item.faculty}
                    </p>

                </div>

                `
            )
            .join("");

}


function getStars(rating) {

    let result = "";

    for (
        let i = 1;
        i <= 5;
        i++
    ) {

        result +=
            i <= rating
                ? "★"
                : "☆";

    }

    return result;

}


/* =====================================================
   PROFILE
===================================================== */

function openProfile() {

    document.getElementById(
        "editName"
    ).value =
        currentStudent.name;


    document.getElementById(
        "editReg"
    ).value =
        currentStudent.regno;


    document.getElementById(
        "editDepartment"
    ).value =
        currentStudent.department;


    document.getElementById(
        "editEmail"
    ).value =
        currentStudent.email;


    document
        .getElementById("profileModal")
        .classList.remove("hidden");

}


function closeProfile() {

    document
        .getElementById("profileModal")
        .classList.add("hidden");

}


function saveProfile() {

    currentStudent.name =
        document
            .getElementById("editName")
            .value
            .trim();


    currentStudent.regno =
        document
            .getElementById("editReg")
            .value
            .trim();


    currentStudent.department =
        document
            .getElementById("editDepartment")
            .value
            .trim();


    currentStudent.email =
        document
            .getElementById("editEmail")
            .value
            .trim();


    localStorage.setItem(
        "currentStudent",
        JSON.stringify(currentStudent)
    );


    let students = getStudents();


    const index =
        students.findIndex(
            item =>
                item.id
                === currentStudent.id
        );


    if (index !== -1) {

        students[index] =
            currentStudent;

        saveStudents(students);

    }


    updateStudentUI();

    closeProfile();


    alert(
        "Profile updated successfully!"
    );

}


/* =====================================================
   ADMIN DASHBOARD
===================================================== */

function openAdminDashboard() {

    hideEverything();

    document
        .getElementById("adminDashboard")
        .classList.remove("hidden");


    showAdminHome();

}


function hideAdminPages() {

    document
        .getElementById("adminHome")
        .classList.add("hidden");

    document
        .getElementById("adminStudents")
        .classList.add("hidden");

    document
        .getElementById("adminFeedback")
        .classList.add("hidden");

    document
        .getElementById("adminSummary")
        .classList.add("hidden");

}


function showAdminHome() {

    hideAdminPages();

    document
        .getElementById("adminHome")
        .classList.remove("hidden");

    updateAdminDashboard();

}


function updateAdminDashboard() {

    const students =
        getStudents();

    const feedbacks =
        getFeedbacks();


    document.getElementById(
        "studentCount"
    ).textContent =
        students.length;


    document.getElementById(
        "feedbackCount"
    ).textContent =
        feedbacks.length;


    if (feedbacks.length > 0) {

        const total =
            feedbacks.reduce(
                (sum, item) =>
                    sum + Number(item.rating),
                0
            );


        const average =
            total / feedbacks.length;


        document.getElementById(
            "averageRating"
        ).textContent =
            average.toFixed(1);


        document.getElementById(
            "ratingPercentage"
        ).textContent =
            Math.round(
                (average / 5) * 100
            ) + "%";

    } else {

        document.getElementById(
            "averageRating"
        ).textContent =
            "0.0";


        document.getElementById(
            "ratingPercentage"
        ).textContent =
            "0%";

    }


    renderAdminRecent();

}


/* =====================================================
   ADMIN STUDENTS
===================================================== */

function showAdminStudents() {

    hideAdminPages();

    document
        .getElementById("adminStudents")
        .classList.remove("hidden");


    const students =
        getStudents();


    const container =
        document.getElementById(
            "studentsTable"
        );


    if (students.length === 0) {

        container.innerHTML = `
            <div class="empty-state">
                No students registered yet.
            </div>
        `;

        return;

    }


    container.innerHTML = `

        <div class="table-wrapper">

            <table>

                <thead>

                    <tr>

                        <th>Name</th>

                        <th>Register No</th>

                        <th>Department</th>

                        <th>Email</th>

                    </tr>

                </thead>

                <tbody>

                    ${students
                        .map(
                            student => `

                            <tr>

                                <td>
                                    ${student.name}
                                </td>

                                <td>
                                    ${student.regno}
                                </td>

                                <td>
                                    ${student.department}
                                </td>

                                <td>
                                    ${student.email}
                                </td>

                            </tr>

                            `
                        )
                        .join("")}

                </tbody>

            </table>

        </div>

    `;

}


/* =====================================================
   ADMIN FEEDBACK
===================================================== */

function showAdminFeedback() {

    hideAdminPages();

    document
        .getElementById("adminFeedback")
        .classList.remove("hidden");


    const feedbacks =
        getFeedbacks();


    const container =
        document.getElementById(
            "adminFeedbackList"
        );


    if (feedbacks.length === 0) {

        container.innerHTML = `
            <div class="empty-state">
                No feedback submitted yet.
            </div>
        `;

        return;

    }


    container.innerHTML =
        feedbacks
            .slice()
            .reverse()
            .map(
                feedback => `

                <div class="feedback-item">

                    <div class="feedback-item-header">

                        <div>

                            <h3>
                                ${feedback.subject}
                            </h3>

                            <p>
                                ${feedback.studentName}
                                |
                                ${feedback.regno}
                            </p>

                        </div>

                        <div class="feedback-rating">

                            ${getStars(feedback.rating)}

                        </div>

                    </div>

                    <p>
                        <b>Faculty:</b>
                        ${feedback.faculty}
                    </p>

                    <p>
                        <b>Department:</b>
                        ${feedback.department}
                    </p>

                    <p>
                        <b>Comments:</b>
                        ${feedback.comments}
                    </p>

                    <p>
                        <b>Date:</b>
                        ${feedback.date}
                    </p>

                </div>

                `
            )
            .join("");

}


/* =====================================================
   ADMIN RECENT
===================================================== */

function renderAdminRecent() {

    const container =
        document.getElementById(
            "adminRecent"
        );


    const feedbacks =
        getFeedbacks()
            .slice()
            .reverse()
            .slice(0, 5);


    if (feedbacks.length === 0) {

        container.innerHTML = `
            <div class="empty-state">
                No recent feedback available.
            </div>
        `;

        return;

    }


    container.innerHTML =
        feedbacks
            .map(
                item => `

                <div class="feedback-item">

                    <div class="feedback-item-header">

                        <div>

                            <h3>
                                ${item.subject}
                            </h3>

                            <p>
                                ${item.studentName}
                                •
                                ${item.faculty}
                            </p>

                        </div>

                        <div class="feedback-rating">
                            ${getStars(item.rating)}
                        </div>

                    </div>

                </div>

                `
            )
            .join("");

}


/* =====================================================
   SUMMARY
===================================================== */

function showSummary() {

    hideAdminPages();

    document
        .getElementById("adminSummary")
        .classList.remove("hidden");


    const feedbacks =
        getFeedbacks();


    const container =
        document.getElementById(
            "summaryContent"
        );


    if (feedbacks.length === 0) {

        container.innerHTML = `
            <div class="empty-state">
                No feedback available for analysis.
            </div>
        `;

        return;

    }


    const total =
        feedbacks.reduce(
            (sum, item) =>
                sum + Number(item.rating),
            0
        );


    const average =
        total / feedbacks.length;


    const counts = {

        5: feedbacks.filter(
            item => Number(item.rating) === 5
        ).length,

        4: feedbacks.filter(
            item => Number(item.rating) === 4
        ).length,

        3: feedbacks.filter(
            item => Number(item.rating) === 3
        ).length,

        2: feedbacks.filter(
            item => Number(item.rating) === 2
        ).length,

        1: feedbacks.filter(
            item => Number(item.rating) === 1
        ).length

    };


    container.innerHTML = `

        <div class="stats-grid">

            <div class="stat-box purple-bg">

                <span>
                    TOTAL RESPONSES
                </span>

                <strong>
                    ${feedbacks.length}
                </strong>

            </div>

            <div class="stat-box teal-bg">

                <span>
                    AVERAGE RATING
                </span>

                <strong>
                    ${average.toFixed(1)}
                </strong>

            </div>

            <div class="stat-box pink-bg">

                <span>
                    5 STAR RATINGS
                </span>

                <strong>
                    ${counts[5]}
                </strong>

            </div>

            <div class="stat-box dark-bg">

                <span>
                    OVERALL SCORE
                </span>

                <strong>
                    ${Math.round(
                        average / 5 * 100
                    )}%
                </strong>

            </div>

        </div>


        <div class="feedback-item">

            <h3>
                Rating Distribution
            </h3>

            <p>
                ⭐⭐⭐⭐⭐ : ${counts[5]}
            </p>

            <p>
                ⭐⭐⭐⭐ : ${counts[4]}
            </p>

            <p>
                ⭐⭐⭐ : ${counts[3]}
            </p>

            <p>
                ⭐⭐ : ${counts[2]}
            </p>

            <p>
                ⭐ : ${counts[1]}
            </p>

        </div>

    `;

}


/* =====================================================
   THEME
===================================================== */

function toggleTheme() {

    document.body.classList.toggle(
        "dark"
    );


    const isDark =
        document.body.classList.contains(
            "dark"
        );


    localStorage.setItem(
        "darkTheme",
        isDark
    );

}


if (
    localStorage.getItem("darkTheme")
    === "true"
) {

    document.body.classList.add(
        "dark"
    );

}


/* =====================================================
   LOGOUT
===================================================== */

function logout() {

    currentStudent = null;

    localStorage.removeItem(
        "currentStudent"
    );

    showLogin();

}


/* =====================================================
   START
===================================================== */

showLogin();