function login() {
  const username = document.getElementById("username").value;
  const password = document.getElementById("password").value;
  const error = document.getElementById("error");

  if (username === "student" && password === "1234") {
    window.location.href = "dashboard.html";
  } else 
    error.textContent = "❌ اسم المستخدم أو كلمة المرور غير صحيحة";
 function logout(){
  window.location.href= "index.html";
}
