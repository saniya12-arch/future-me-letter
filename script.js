window.onload = function () {
  checkLetter();
};

function saveLetter() {
  let letter = document.getElementById("letter").value;
  let date = document.getElementById("date").value;

  if (letter === "" || date === "") {
    document.getElementById("status").innerText = "Please fill all fields!";
    return;
  }

  localStorage.setItem("letter", letter);
  localStorage.setItem("date", date);

  document.getElementById("status").innerText = "🔒 Letter locked!";
  document.getElementById("letter").value = "";
}

function checkLetter() {
  let savedLetter = localStorage.getItem("letter");
  let savedDate = localStorage.getItem("date");

  if (!savedLetter || !savedDate) return;

  let today = new Date().toISOString().split("T")[0];

  if (today >= savedDate) {
    document.getElementById("output").innerText = "💌 " + savedLetter;
    document.getElementById("status").innerText = "Your letter is unlocked!";
  } else {
    document.getElementById("status").innerText =
      "🔒 Locked until " + savedDate;
  }
}
