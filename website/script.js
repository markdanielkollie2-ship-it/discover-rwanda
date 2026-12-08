
function goToTools() {
  window.location.href = "tools.html";
}


function showAge() {
  var year = Number(document.getElementById("birthYear").value);
  var thisYear = new Date().getFullYear();
  var result = document.getElementById("ageResult");

  if (!Number.isInteger(year) || year < 1900 || year > thisYear) {
    result.textContent = "Error: enter a year between 1900 and " + thisYear;
  } else {
    result.textContent = "Your age is " + (thisYear - year) + " years";
  }
}


function checkLogin() {
  var username = document.getElementById("username").value;
  var password = document.getElementById("password").value;
  var result = document.getElementById("loginResult");

  if (!username.includes("@")) {
    result.textContent = "Error: username must contain @";
  } else if (password.length === 0) {
    result.textContent = "Error: enter a password";
  } else if (password.length > 5) {
    result.textContent = "Error: password must not be more than 5 characters";
  } else {
    result.textContent = "Username and password accepted";
  }
}


function showTable() {
  var input = document.getElementById("number").value;
  var result = document.getElementById("tableResult");

  if (input === "") {
    result.textContent = "Error: enter a number";
    return;
  }

  var number = Number(input);
  var table = "";
  for (var i = 1; i <= 12; i++) {
    table += number + " x " + i + " = " + (number * i) + "<br>";
  }
  result.innerHTML = table;
}
