//wspolne dla wszystkiego
let a = Number(prompt("Podaj liczbe a:"))
let b = Number(prompt("Podaj liczbe b:"))
let c = Number(prompt("Podaj liczbe c:"))
let height = Number(prompt("Podaj wzrost:"))
let weight = Number(prompt("Podaj wage:"))


//1
document.writeln(`Suma: ${a + b}`)


//2
document.writeln(`Roznica: ${a - b}`)
document.writeln(`Iloraz: ${a / b}`)
document.writeln(`Iloczyn: ${a * b}`)


//3
const container = document.getElementById("result")
const choice = prompt("+ - * /. operacja liczb a i b")

switch(choice) {
 case '+':
 container.innerHTML = a + b;
 break;
 case '-':
 container.innerHTML = a - b;
 break;
 case '*':
 container.innerHTML = a * b;
 break;
 case '/':
 container.innerHTML = a / b;
 break;
}


//4
document.writeln(`Max: ${Math.max(a, b, c)}`)


//5
if(height > 180) {
 document.writeln("wysoki")
} else if(height > 150) {
 document.writeln("sredni")
} else {
 document.writeln("niski")
}


//6
const bmi = weight / Math.pow(height / 100, 2)

if(bmi > 25) {
 document.writeln("za duzo")
} else if(bmi > 18.5) {
 document.writeln("ok")
} else {
 document.writeln("za malo")
}


//7 
const older = () => {
 let date1 = document.getElementById("date1").value
 let date2 = document.getElementById("date2").value

 if(!date1 || !date2) {
  alert("Podaj obie daty")
 } else if(date1 < date2) {
  alert("Pierwsza osoba jest starsza")
 } else if(date1 > date2) {
  alert("Druga osoba jest starsza")
 } else {
  alert("Osoby sa w tym samym wieku")
 }
}


//8 
const leapYear = (year) => {
 if(year % 400 == 0 || (year % 4 == 0 && year % 100 != 0)) {
  console.log("Rok przestepny")
 } else {
  console.log("Rok nieprzestepny")
 }
}

leapYear(2024)


//9
const checkPassword = () => {
 let password = document.getElementById("password").value
 const strength = document.getElementById("strength")

 if(password.length <= 4 ||
    !/[0-9]/.test(password) ||
    !/[A-Z]/.test(password) ||
    !/[a-z]/.test(password) ||
    !/[^a-zA-Z0-9]/.test(password)) {
  strength.innerHTML = "Slabe"
 } else if(password.length < 8) {
  strength.innerHTML = "Srednie"
 } else {
  strength.innerHTML = "Mocne"
 }
}


//10 
const triangle = () => {
 let x = Number(prompt("Podaj bok a:"))
 let y = Number(prompt("Podaj bok b:"))
 let z = Number(prompt("Podaj bok c:"))

 if(Number.isInteger(x) && Number.isInteger(y) && Number.isInteger(z) &&
    x > 0 && y > 0 && z > 0 &&
    x + y > z && x + z > y && y + z > x) {
  console.log("Mozna utworzyc trojkat")
 } else {
  console.log("Nie mozna utworzyc trojkata")
 }
}

triangle()


//11
const cipher = () => {
 let text = document.getElementById("text").value
 let alphabet = "abcdefghijklmnopqrstuvwxyz"
 let result = ""

 for(let i = 0; i < text.length; i++) {
  let letter = text[i].toLowerCase()
  let index = alphabet.indexOf(letter)

  if(index == -1) {
   result += text[i]
  } else {
   result += alphabet[(index + 2) % 26]
  }
 }

 document.getElementById("result").innerHTML = result
}