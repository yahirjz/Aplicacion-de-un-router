
export function initStep(params){
    const div = document.createElement("div");
   
    div.innerHTML =`
    <style>
            .container{
                padding: 0 20px;
            }
        </style>

    <mi-header></mi-header>
    <div class = "container">
    <mi-title>Necesitamos algunos datos mas</mi-title>
    <mi-input type="email">Email</mi-input>
    <mi-input>Comida favorita</mi-input>
    <mi-select>Alguna de estas tres opciones </mi-select>
    <mi-button class="principal" >Comenzar</mi-button>
    <mi-button class ="volver"> Volver</mi-button>
    </div>
    <mi-footer>Footer</mi-footer>
    `
    const comenzarButton = div.querySelector(".principal");
    comenzarButton?.addEventListener("click", ()=>{
        params.goTo("/thankyou")
        
    });
    const volverButton = div.querySelector(".volver");
    volverButton?.addEventListener("click", ()=>{
        params.goTo("/welcome")
        
    });
    return div
}