let users = [
  { firstName: "Ali", lastName: "Valiyev", email: "ali@mail.com", password: "12345" },
  { firstName: "Laylo", lastName: "Karimova", email: "laylo@mail.com", password: "qwerty" },
  { firstName: "Sardor", lastName: "Xudoyberdiyev", email: "sardor@mail.com", password: "abc123" }
];

document.querySelector("#registerForm").addEventListener("submit", function(e) {
  e.preventDefault();

  let firstName = document.querySelector("#FirstName").value;
  let lastName = document.querySelector("#LastName").value;
  let email = document.querySelector("#email").value;
  let password = document.querySelector("#Password").value;
  let confirmPassword = document.querySelector("#ConfirmPassword").value;
  let msg = document.querySelector("#registerMsg");

  if (!firstName || !lastName || !email || !password || !confirmPassword) {
    msg.textContent = "Barcha maydonlarni to'ldiring!";
    msg.className = "message error";
    return;
  }

  if (password !== confirmPassword) {
    msg.textContent = "Parollar mos emas!";
    msg.className = "message error";
    return;
  }

  users.push({ firstName, lastName, email, password });
  msg.textContent = "Ro'yxatdan muvaffaqiyatli o'tdingiz!";
  msg.className = "message success";
});

document.querySelector("#loginForm").addEventListener("submit", function(e) {
  e.preventDefault();

  let email = document.querySelector("#loginEmail").value;
  let password = document.querySelector("#loginPassword").value;
  let msg = document.querySelector("#loginMsg");

  let user = null;

  for (let i = 0; i < users.length; i++) {
    if (users[i].email === email && users[i].password === password) {
      user = users[i];
      break;
    }
  }

  if (user) {
    msg.textContent = "Xush kelibsiz, " + user.firstName + " " + user.lastName + "!";
    msg.className = "message success";
  } else {
    msg.textContent = "Email yoki parol noto'g'ri!";
    msg.className = "message error";
  }
});
