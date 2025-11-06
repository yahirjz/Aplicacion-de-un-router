export function initSeccion(){
    class Seccion extends HTMLElement{
        constructor(){
            super();
            this.render();
        }
        render(){
            const shadow = this.attachShadow({mode: "open"});
            const div = document.createElement("div");
            div.innerHTML =`
            <style>
                span{
                    font-weight: 500;
                    font-size: 22px;
                    font-family: Poppins;
                    padding:20px 0 0 0;
                }
                  section{
                    margin:60px 0;
                  }  
            </style>
                <section>
                    <span><slot>Para continuar ingresá tu nombre</slot></span>
                </section>
            `
            shadow.appendChild(div)
        }
    }
    customElements.define("mi-seccion", Seccion);
}