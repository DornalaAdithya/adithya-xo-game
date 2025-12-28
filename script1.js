const form = document.getElementById("playerForm");

form.addEventListener("submit", (e) => {
  e.preventDefault();
  const p1 = document.getElementById("p1").value.trim();
  const p2 = document.getElementById("p2").value.trim();

  if (!p1 || !p2) {
    alert("Enter both players name!");
    return;
  }

  localStorage.setItem("playerX", p1);
  localStorage.setItem("playerO", p2);

  window.location.href = "game.html";
});
