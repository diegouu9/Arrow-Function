const LogIn = () => {
    const user = document.getElementById("user").value;
    const password = document.getElementById("password").value;
    const error = document.getElementById("error");
// acá deberían ir las constantes de user y password, pero se abrevian en el IF

    if (user == "admin1234" && password == "1234") {
        alert("You logged in correctly");
    }else{
        error.textContent = "Wrong user or password";
    }
} 