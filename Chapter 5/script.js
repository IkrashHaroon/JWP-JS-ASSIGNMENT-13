// Q1
var num1 = 5;
var num2 = 3;
var sum = num1 + num2;
document.write("Sum of " + num1 + " and " + num2 + " is " + sum + "<br>");

// Q2
var sub = num1 - num2;
document.write("Subtraction of " + num1 + " and " + num2 + " is " + sub + "<br>");
var mul = num1 * num2;
document.write("Multiplication of " + num1 + " and " + num2 + " is " + mul + "<br>");
var div = num1 / num2;
document.write("Division of " + num1 + " and " + num2 + " is " + div + "<br>");
var mod = num1 % num2;
document.write("Modulus of " + num1 + " and " + num2 + " is " + mod + "<br><br>");

// Q3
var a;
document.write("Value after variable declaration is: " + a + "<br>");
a = 5;
document.write("Initial value: " + a + "<br>");
a++;
document.write("Value after increment is: " + a + "<br>");
a = a + 7;
document.write("Value after addition is: " + a + "<br>");
a--;
document.write("Value after decrement is: " + a + "<br>");
var remainder = a % 3;
document.write("The remainder is: " + remainder + "<br><br>");

// Q4
var ticketPrice = 600;
var totalCost = ticketPrice * 5;
document.write("Total cost to buy 5 tickets is " + totalCost + " PKR<br><br>");

// Q5
var tableNum = 4;
document.write("Table of " + tableNum + "<br>");
document.write(tableNum + " x 1 = " + (tableNum*1) + "<br>");
document.write(tableNum + " x 2 = " + (tableNum*2) + "<br>");
document.write(tableNum + " x 3 = " + (tableNum*3) + "<br>");
document.write(tableNum + " x 4 = " + (tableNum*4) + "<br>");
document.write(tableNum + " x 5 = " + (tableNum*5) + "<br>");
document.write(tableNum + " x 6 = " + (tableNum*6) + "<br>");
document.write(tableNum + " x 7 = " + (tableNum*7) + "<br>");
document.write(tableNum + " x 8 = " + (tableNum*8) + "<br>");
document.write(tableNum + " x 9 = " + (tableNum*9) + "<br>");
document.write(tableNum + " x 10 = " + (tableNum*10) + "<br><br>");

// Q6
var celsius = 25;
var fahrenheit = (celsius * 9/5) + 32;
document.write(celsius + "°C is " + fahrenheit + "°F<br>");
var fTemp = 70;
var cTemp = (fTemp - 32) * 5/9;
document.write(fTemp + "°F is " + cTemp + "°C<br><br>");

// Q7
var price1 = 650;
var price2 = 100;
var qty1 = 3;
var qty2 = 7;
var shipping = 100;
var total = (price1*qty1) + (price2*qty2) + shipping;
document.write("Price of item 1 is " + price1 + "<br>");
document.write("Quantity of item 1 is " + qty1 + "<br>");
document.write("Price of item 2 is " + price2 + "<br>");
document.write("Quantity of item 2 is " + qty2 + "<br>");
document.write("Shipping charges " + shipping + "<br>");
document.write("Total cost of your order is " + total + "<br><br>");

// Q8
var totalMarks = 980;
var marksObtained = 804;
var percentage = (marksObtained / totalMarks) * 100;
document.write("Total Marks: " + totalMarks + "<br>");
document.write("Marks Obtained: " + marksObtained + "<br>");
document.write("Percentage: " + percentage + "%<br><br>");

// Q9
var dollar = 10;
var riyal = 25;
var pkr = (dollar * 104.80) + (riyal * 28);
document.write("Total Currency in PKR: " + pkr + "<br><br>");

// Q10
var num = 10;
var result = ((num + 5) * 10) / 2;
document.write("Result is: " + result + "<br><br>");

// Q11
var currentYear = 2025;
var birthYear = 2005;
var age1 = currentYear - birthYear;
var age2 = age1 - 1;
document.write("They are either " + age1 + " or " + age2 + " years old<br><br>");

// Q12
var radius = 20;
var circumference = 2 * 3.142 * radius;
var area = 3.142 * radius * radius;
document.write("Radius of circle: " + radius + "<br>");
document.write("The circumference is " + circumference + "<br>");
document.write("The area is " + area + "<br><br>");

// Q13
var snack = "Chocolate chip";
var currentAge = 20;
var maxAge = 65;
var perDay = 3;
var totalSnack = (maxAge - currentAge) * 365 * perDay;
document.write("Favourite Snack: " + snack + "<br>");
document.write("Current age: " + currentAge + "<br>");
document.write("Estimated Maximum Age: " + maxAge + "<br>");
document.write("Amount of snacks per day: " + perDay + "<br>");
document.write("You will need " + totalSnack + " " + snack + " to last you until the ripe old age of " + maxAge + "<br>");