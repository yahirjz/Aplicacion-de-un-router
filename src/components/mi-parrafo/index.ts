export function initParrafos() {
    class Parrafo extends HTMLElement{
        constructor(){
            super();
            this.render();
        }
        render(){
            const shadow = this.attachShadow({mode: "open"});
            const div = document.createElement("div")
            div.innerHTML = `
            <style>
                p{
                    font-size:18px;
                    font-weight:400;
                    font-family: Poppins;
                    padding:21px 0 50px 0;
                }
            </style>
            <p>
                <slot>
                Lorem ipsum dolor sit amet consectetur adipisicing elit. Veniam consequuntur iure voluptas quia accusantium voluptatum aspernatur provident et repudiandae quam veritatis, libero porro sit beatae laboriosam a aut consequatur quidem?
                </slot>            
            </p>
                
            `
            shadow.appendChild(div);
        }
    }
    customElements.define("mi-parrafo", Parrafo);
}