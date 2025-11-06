export function initTitlte(){
    class Tittle extends HTMLElement{
        constructor(){
            super();
            this.render();
        }
        render(){
            
            const shadow = this.attachShadow({mode: 'open'});
            const div = document.createElement("div");
            div.innerHTML = `
                <style>
                    h1{
                         font-size:52px;
                        font-weight:700;
                        font-family:'Poppins';
                    }
                </style>
                <h1><slot>Bienvenidos</slot></h1>
            `
            shadow.appendChild(div);
        }
    }
    customElements.define("mi-title", Tittle);
}