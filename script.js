function login() {
  let username = document.getElementById("username").value.trim();
  let password = document.getElementById("password").value.trim();
  let error = document.getElementById("error");

  if (username === "" || password === "") {
    error.textContent = "من فضلك أدخل اسم المستخدم وكلمة المرور.";
    error.style.color = "red";
  } else if (username === "student" && password === "1234") {
    // تسجيل دخول ناجح
    error.textContent = "";
    window.location.href = "course.html"; //herf="index.html"; هنا هيتحول للصفحة الرئيسية
  } else {
    error.textContent = "اسم المستخدم أو كلمة المرور غير صحيحة.";
    error.style.color = "red";
  }
}
