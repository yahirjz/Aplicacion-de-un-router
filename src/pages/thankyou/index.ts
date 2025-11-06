export function initThankyou(params){
    const div = document.createElement("div");
    div.innerHTML =`
        <style>
            .container{
                padding: 0 20px;
            }
        </style>
        <mi-header></mi-header>
        <div class = "container">
        <mi-title>Gracias</mi-title>
        <mi-seccion>Toda la información que nos brindaste es muy importane</mi-seccion>
        <mi-button class="principal" >De nada</mi-button>
        </div>
    `
    const comenzarButton = div.querySelector(".principal");
    comenzarButton?.addEventListener("click", ()=>{
        params.goTo("/welcome");
        
    });

    return div
}