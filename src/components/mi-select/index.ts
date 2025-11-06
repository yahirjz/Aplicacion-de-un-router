export function initSelect(){
    class Select extends HTMLElement{
        constructor(){
            super();
            this.render();
        }
        
        render(){
            const shadow = this.attachShadow({mode: "open"});
            const div = document.createElement("div");
            div.innerHTML =`
                <style>
                    div{
                         display:flex;
                        flex-direction:column;
                        padding:25px 0;
                    }
                    label{
                         font-size:18px;
                    }
                    select{
                        height: 55px;
                        border: solid 2px #000;
                        border-radius:5px;
                    }
                </style>

                <label><slot></slot></label>
                <select>
                    <option>piedra</option>
                    <option>papel</option>
                    <option>tijera</option>
                </select>
            `
            shadow.appendChild(div);
        }
    }
        customElements.define("mi-select", Select);
}