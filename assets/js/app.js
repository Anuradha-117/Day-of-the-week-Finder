function findDay() {
    let d = parseInt(document.getElementById("day").value);
    let m = parseInt(document.getElementById("month").value);
    let y = parseInt(document.getElementById("year").value);

    if (m < 1 || m > 12 || d < 1 || d > 31) {
        document.getElementById("answer").innerHTML = "Invalid Date! Please check your inputs.";
        return; 
    }

    let y0 = y - Math.floor((14 - m) / 12);
    let x = y0 + Math.floor(y0 / 4) - Math.floor(y0 / 100) + Math.floor(y0 / 400);
    let m0 = m + 12 * Math.floor((14 - m) / 12) - 2;
    let d0 = (d + x + Math.floor((31 * m0) / 12)) % 7;

    let dayName = "";
    if (d0 == 0) {
        dayName = "Sunday";
    } else if (d0 == 1) {
        dayName = "Monday";
    } else if (d0 == 2) {
        dayName = "Tuesday";
    } else if (d0 == 3) {
        dayName = "Wednesday";
    } else if (d0 == 4) {
        dayName = "Thursday";
    } else if (d0 == 5) {
        dayName = "Friday";
    } else if (d0 == 6) {
        dayName = "Saturday";
    }
    document.getElementById("answer").innerHTML = "Day of the week is " + dayName;
}