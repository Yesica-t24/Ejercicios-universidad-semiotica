/*/funciones
function saludar(){
   // console.log("Javascript");
    let saludo = "Javascript"
    return saludo
}
alert(saludar()); 

//funcion para cuando se hace clic en boton cambio el texto en etiqueta h2
const btn= document.querySelector("button");
btn.addEventListener('click', ()=>{
    let texto=document.querySelector('h2');
    texto.innerHTML="texto cambiado";

})   

let imagen= document.querySelector("img");
    imagen.onclick=function(){
        let misrc=imagen.getAttribute("src");
        if(misrc== "img/mine1.png"){
            imagen.setAttribute("src","img/mine3.png" );

         }else{
            imagen.setAttribute("src", "img/mine1.png");
         }
    }     */

function mostrartexto(){

    let dato= document.getElementById("texto").value;
    document.getElementById("resultado").innerText = "Escribiste  " + dato;
}
