export function initFooter(){
    class Footer extends HTMLElement{
        constructor(){
            super();
            this.render();
        }
        render(){
            const shadow =this.attachShadow({mode: 'open'});
            const div = document.createElement("div");
            div.innerHTML =`
                <style>
                    div{
                        background:#FFA0EA;
                        height:233px;
                        margin-top:150px;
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
                <span><slot></slot></span>
            `
            shadow.appendChild(div);
        }
    }
    customElements.define("mi-footer", Footer);
}