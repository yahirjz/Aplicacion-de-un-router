
export function initWelcome(params){
    const div = document.createElement("div");
    div.innerHTML = `
        <style>
            .container{
                padding: 0 20px;
            }
        </style>
        <mi-header></mi-header>
        <div class = "container">
            <mi-title>Te damos la biemvenida a la página</mi-title>
            <mi-parrafo></mi-parrafo>
            <mi-seccion></mi-seccion>
            <mi-input>Nombre</mi-input>
            <mi-button class="principal" >Comenzar</mi-button>
            <mi-button> Volver</mi-button>
        </div>
        <mi-footer>Footer</mi-footer>
       
    `

    const comenzarButton = div.querySelector(".principal");
    comenzarButton?.addEventListener("click", ()=>{
        params.goTo("/step-1")
        
    });

    return div
}