function showMessage() {
  const text = "You are truly special 💖 Keep smiling always!";
  let i = 0;

  const surprise = document.getElementById("surprise");
  surprise.style.display = "block";
  surprise.innerHTML = "<h2>💌 A Special Message</h2><p id='typing'></p>";

  function typeWriter() {
    if (i < text.length) {
      document.getElementById("typing").innerHTML += text.charAt(i);
      i++;
      setTimeout(typeWriter, 50);
    }
  }

  typeWriter();
  surprise.scrollIntoView({ behavior: "smooth" });
}