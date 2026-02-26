function calculateDays() {
    const dob = document.getElementById("dob").value;

    if (!dob) {
        document.getElementById("result").innerHTML = "Please select your date of birth.";
        return;
    }

    const birthDate = new Date(dob);
    const today = new Date();

    const difference = today - birthDate;

    // Convert milliseconds to days
    const days = Math.floor(difference / (1000 * 60 * 60 * 24));

    if (days < 0) {
        document.getElementById("result").innerHTML = "You haven't been born yet!";
        return;
    }

    document.getElementById("result").innerHTML = 
        "You have lived approximately <b>" + days.toLocaleString() + "</b> days.";
}

function goHome() {
    window.location.href = "index.html"; 
}