let am = 10;

    document.writeln("The value of a is: " + a + "<br><br>");


    document.writeln("the value of ++a is " + (++a) + "<br>");
    document.writeln("now the value of a is " + (a) + "<br>");

    document.writeln("the value of a++ is " + (a++) + "<br>");
    document.writeln("now the value of a is " + (a) + "<br>");

    document.writeln("now the value of --a is " + (--a) + "<br>");
    document.writeln("now the value of a is " + (a) + "<br>");

    document.writeln("now the value of a-- is " + (a--) + "<br>");
    document.writeln("now the value of a is " + (a) + "<br>");

    //Q2

    var a = 2, b = 1;

    var result = --a - --b || b | b--;


console.log(result);

//Q3

let name = prompt('what is your name')

    document.writeln("Hello, " + name + "! Welcome to my website");

        let num = prompt("Enter a number to display its multiplication table:", 5);

    if (num === null || num.trim() === "") {
      num = 5;
    } else {
      num = Number(num);
    }

    document.write("<h2>Multiplication Table of " + num + "</h2>");


    for (let i = 1; i <= 10; i++) {
      document.write(num + " x " + i + " = " + (num * i) + "<br>");
    };


    //Q4

      let subject1 = prompt("Enter first subject name:");
    let subject2 = prompt("Enter second subject name:");
    let subject3 = prompt("Enter third subject name:");

    document.writeln("Subject 1: " + subject1 + "<br>");
    document.writeln("Subject 2: " + subject2 + "<br>");
    document.writeln("Subject 3: " + subject3 + "<br>");

    //Q5

    let subject_1 = prompt("Enter first subject name:");
    let subject_2 = prompt("Enter second subject name:");
    let subject_3 = prompt("Enter third subject name:");


    let totalMarks = 100;

    document.writeln("<h2>Subjects and Total Marks</h2>");
    document.writeln(subject_1 + " : " + totalMarks + "<br>");
    document.writeln(subject_2 + " : " + totalMarks + "<br>");
    document.writeln(subject_3 + " : " + totalMarks + "<br>");

    //Q6

        let subject$ = prompt("Enter first subject name:");
    let subject_ = prompt("Enter second subject name:");
    let $subject = prompt("Enter third subject name:");

    // total marks for each subject
    let totalMarks2 = 100;

    // take obtained marks for the first subject
    let obtained1 = prompt("Enter obtained marks for " + subject$ + ":");

    // display results
    document.writeln("<h2>Subjects and Marks</h2>");
    document.writeln(subject$ + " : " + totalMarks2 + " | Obtained: " + obtained1 + "<br>");
    document.writeln(subject_ + " : " + totalMarks2 + "<br>");
    document.writeln($subject + " : " + totalMarks2 + "<br>");

    //Q7

     let obtained2 = prompt("Enter obtained marks for " + subject_ + ":");
    let obtained3 = prompt("Enter obtained marks for " + $subject + ":");

        document.writeln(subject_ + " : " + totalMarks2 + " | Obtained: " + obtained2 + "<br>");
    document.writeln($subject + " : " + totalMarks2 + " | Obtained: " + obtained3 + "<br>");