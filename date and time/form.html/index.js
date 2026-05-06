function handleSubmit(event) {
  event.preventDefault(); // prevent page reload

  const name = document.getElementById("name").value;
  const email = document.getElementById("email").value;
  const mobile = document.getElementById("mobile").value;
  const college = document.getElementById("college").value;
  const department = document.getElementById("department").value;

  const resultText =
    "Name: " + name + "\n" +
    "Email: " + email + "\n" +
    "Mobile: " + mobile + "\n" +
    "College/School: " + college + "\n" +
    "Class/Department: " + department;

  document.getElementById("result").textContent = resultText;
}
