function calculateGrade(marks) {
    let grade;

    if (marks >= 90) {
        grade = "A+";
    }
    else if (marks >= 80) {
        grade = "A";
    }
    else if (marks >= 70) {
        grade = "B";
    }
    else if (marks >= 60) {
        grade = "C";
    }
    else if (marks >= 50) {
        grade = "D";
    }
    else {
        grade = "Fail";
    }

    return grade;
}

let marks = +prompt("Enter your marks:");
let result = calculateGrade(marks);

alert("Your Grade is: " + result);