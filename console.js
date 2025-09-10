

// Recuperar el carrito si ya existe en localStorage
let carrito = JSON.parse(localStorage.getItem("carrito")) || [];

// Funcion para calcular total del carrito
function calcularTotal() {
    let total = carrito.reduce((acumulador,producto) => {
        let precioNum = parseFloat(producto.precio.replace("$","").replace(".",""));
        return acumulador + precioNum
    },0);

    console.log("Total del carrito: $" + total);
}

// Seleccionamos todos los botones "Comprar"
const botones = document.querySelectorAll(".boton-comprar");

// Recorremos y agregamos un evento a cada botón
botones.forEach((boton) => {
    boton.addEventListener("click", () => {
        
        const producto = boton.closest(".product");
        const nombre = producto.querySelector("h3").textContent;
        const precio = producto.querySelector("p").textContent;

        // Guardamos en el carrito
        carrito.push({ nombre, precio });

        // Actualizamos localStorage
        localStorage.setItem("carrito", JSON.stringify(carrito));

        // Mostramos mensaje
        console.log(`${nombre} agregado al carrito`);

        console.log("Carrito actual:", carrito);

        calcularTotal();
    });
});

// Mostrar carrito al cargar la página (ejemplo en consola)
console.log("Carrito guardado:", carrito);

// Mostrar total del carrito
calcularTotal();
