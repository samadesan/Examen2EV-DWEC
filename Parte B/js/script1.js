//Enunciado
/*Debes crear una página que te muestre las ofertas que tiene la agencia
de viajes. En un principio puedes seleccionar entre marruecos, cuyo
costo es de 600 y un viaje a india con un coste de 1000.
El campo de texto donde aparecerá el precio del viaje inicialmente no
está, se creara de forma dinámica.

Cuando seleccionamos la casilla extras aparecerá información que tendremos
en un fichero en el servidor, se cargara asíncronamente
utilizar método $.ajax)
animación que hará el borde del elemento sea 20px de ancho y tamaño 25pt*/

$(document).ready(function () {
    
    $("input[name='viaje']").click(function(){

        let radioBtn = $("input[name='viaje']:checked").val();
        console.log(radioBtn);

        let inputPrice = $("<input>",{
            type: "text",
            class: "priceset",
            value: (radioBtn === "marruecos")? "600€" : "1000€",
            readonly: true
        });

        $("#precio").empty().append(inputPrice);
    });
});