//importamos la función para inicializar 
import { initRouter } from "./router";
import { initHeader } from "./components/mi-header";
import { initTitlte } from "./components/mi-title";
import { initParrafos } from "./components/mi-parrafo";
import { initSeccion } from "./components/mi-seccion";
import { initInput } from "./components/mi-input";
import { initButton } from "./components/mi-button";
import { initFooter } from "./components/mi-footer";
import { initSelect } from "./components/mi-select";

(function(){
    const root = document.querySelector(".root");
    //Inicializamos todos los componentes una sola vez
    initHeader();
    initTitlte();
    initButton();
    initParrafos();
    initSeccion();
    initInput();
    initFooter();
    initSelect();
    //verificamos si existe el elemento root
    if(root){
        initRouter(root);
    }
})()