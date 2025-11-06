export function initHeader(){
    class Header extends HTMLElement{
        constructor(){
            super();
            this.render();
        }

        render(){
            const shadow = this.attachShadow({mode: 'open'});
            const div = document.createElement("div");
            div.innerHTML = `
                <style>
                    div{
                        background:#FF8282;
                        height: 60px;
                        display:flex;
                        justify-content:center;
                        align-items:center; 
                    }
                    span{
                        font-size:22px;
                        font-weight:500;
                        font-family:'Poppins';
                    }
                </style>
                <div>
                    <span><slot>Header</slot></span>
                </div>
               
            `
            shadow.appendChild(div);
        }
    }
    customElements.define("mi-header", Header);
}