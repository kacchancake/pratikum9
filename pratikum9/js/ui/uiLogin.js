function renderLogin(container) {
  container.innerHTML = `
    <div class="card">
      <h2>Login</h2>
      <input id="email" type="email" placeholder="Email">
      <input id="password" type="password" placeholder="Password">
      <button class="primary" onclick="login()">Login</button>
      <p>Email: user@mail.com<br>Password: 123456</p>
      <hr>
      <p>Belum punya akun?</p>
      <button onclick="navigate('register')">Register</button>
    </div>
  `;
}

function renderRegister(container) {
  container.innerHTML = `
    <div class="card">
      <h2>Register</h2>
      <input id="reg_name" type="text" placeholder="Nama">
      <input id="reg_email" type="email" placeholder="Email">
      <input id="reg_password" type="password" placeholder="Password">
      <button class="primary" onclick="register()">Daftar</button>
      <p>Sudah punya akun?</p>
      <button onclick="navigate('login')">Login</button>
    </div>
  `;
}

function login() {
  const email = document.getElementById("email").value;
  const pass = document.getElementById("password").value;

 const savedUser = JSON.parse(localStorage.getItem("user"));
  if (!savedUser) {
    alert("Belum ada akun, silakan register");
    return;
  }
  if (email === savedUser.email && pass === savedUser.password) {
    state.user = savedUser;
    updateHeader();
    navigate("home");
  } else {
    alert("Login gagal");
  }
}

function register() {
  const name = document.getElementById("reg_name").value;
  const email = document.getElementById("reg_email").value;
  const pass = document.getElementById("reg_password").value;

  if (!name || !email || !pass) {
    alert("Semua field wajib diisi");
    return;
  }
   const user = { name, email, password: pass };
  localStorage.setItem("user", JSON.stringify(user));
  alert("Register berhasil, silakan login");
  navigate("login");

  // simulasi register 
  state.user = { name, email, password: pass };
  updateHeader();
  navigate("home");
}

//function untuk logout
function logout() {
    state.user = null;
    state.cart = [];
    updateHeader();
    navigate("home");
}