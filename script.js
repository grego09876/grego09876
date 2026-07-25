const boton = document.getElementById("menu-toggle");
const menu = document.getElementById("menu");

boton.addEventListener("click", () => {
    menu.classList.toggle("active");

    const icono = boton.querySelector("i");

    if(menu.classList.contains("active")){
        icono.classList.remove("fa-bars");
        icono.classList.add("fa-times");
    }else{
        icono.classList.remove("fa-times");
        icono.classList.add("fa-bars");
    }
});
