export function initButton(){
    class Button extends HTMLElement{
        constructor(){
            super();
           
        }
        connectedCallback(){
            const clase = this.getAttribute("class");
            const id = this.getAttribute("id")||"id"
            
                this.render(clase, id);
           
        }
        render(clase:string | null , id:string){
            const shadow = this.attachShadow({mode: "open"});
            const div = document.createElement("div");

            //Estilos del botton
            let buttonStyles = `
                background: #fff;
                border: solid 2px #000;
            `
            if(clase === "principal"){
                buttonStyles = `
                background:#9CBBE9;
                border-style:none;
                `
            }

            div.innerHTML =`
                <style>
                   button{
                    ${buttonStyles}
                    height: 60px;
                    width: 100%;
                    border-radius: 5px;
                    font-size:20px;
                    font-family:'Poppins';
                    font-weight:500;
                    
                   }
                    div{
                    padding:15px;
                    }
                </style>

                <button id = "${id}"><slot></slot></button>
            `
            shadow.appendChild(div);
        }
    }
    customElements.define("mi-button", Button);
}