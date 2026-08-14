function alternartitulo() {
    const titulo = document.querySelector("#titulo");

    if (document.body.style.backgroundColor === "black") {
        document.body.style.backgroundColor = "white";
        titulo.style.color = "black";
    } else {
        document.body.style.backgroundColor = "black";
        titulo.style.color = "white";
    }
}