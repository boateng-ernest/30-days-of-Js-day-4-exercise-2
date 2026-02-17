// 30 days of javascript - day 4, exercise 2

// Q1

let score = 45;

if (score >= 80 && score <= 100) {
    console.log("A");
} 
else if (score >= 70 && score <= 79) {
    console.log("B");
} 
else if (score >= 60 && score <= 69) {
    console.log("C");
} 
else if (score >= 50 && score <= 59) {
    console.log("D");
} 
else if (score >= 0 && score <= 49) {
    console.log("F");
} 
else {
    console.log("Invalid score");
}


//Q2
let month = prompt("Enter the month:");

if (month === "september" || month === "october" || month === "november") {
    alert("The season is Autumn.");
} else if (month === "december" || month === "january" || month === "february") {
    alert("The season is Winter.");
} else if (month === "march" || month === "april" || month === "may") {
    alert("The season is Spring.");
} else if (month === "june" || month === "july" || month === "august") {
    alert("The season is Summer.");
} else {
    alert("Invalid month entered.");
}


// Q3
let day = prompt('enter a day: ');

if(day === "monday"){
    alert('Monday is a working day');
}
else if(day === "tueday"){
    alert('tuesday is a working day');
}
else if(day === "wednesday"){
    alert('wednesday is a working day');
}
else if(day === "thursday"){
    alert('thursday is a working day');
}
else if(day === "friday"){
    alert('friday is a working day');
}
else if(day === "saturday"){
    alert('saturday is a weekend');
}
else if(day === "sunday"){
    alert('sunday is a weekend');
}