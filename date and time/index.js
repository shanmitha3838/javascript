function showDateTime() {
  const now = new Date();
  document.getElementById("date").textContent = "Date: " + now.toLocaleDateString();
  document.getElementById("time").textContent = "Time: " + now.toLocaleTimeString();
}