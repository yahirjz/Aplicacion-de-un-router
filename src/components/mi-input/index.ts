export function initInput(){
    class Input extends HTMLElement{
        constructor(){
            super();
           
        }
        connectedCallback(){
            //Obtenemos el type de nuestro input y si no ahi usamos "text" por defecto
            const type = this.getAttribute("type") || "text";
            const id = this.getAttribute("id") || "id";
            this.render(type, id);
        }
        render(type:string, id:string){
            const shadow = this.attachShadow({mode: "open"});
            const div = document.createElement("div");
            div.innerHTML = `
            <style>
                div{
                    display:flex;
                    flex-direction:column;
                    padding:25px 0;
                }
                label{
                    font-size:18px;

                }
                input{
                    height: 55px;
                    border: solid 2px #000;
                    border-radius:5px;
                }
            </style>
            <label><slot></slot></label>
            <input type ="${type}" id="${id}">

            `
            shadow.appendChild(div);
        }
    } 
    customElements.define("mi-input", Input);
}