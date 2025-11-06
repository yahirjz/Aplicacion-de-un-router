import { initWelcome } from "./pages/welcome";
import { initStep } from "./pages/step-1";
import { initThankyou } from "./pages/thankyou";
const routes =[
    {
        path: /\/welcome/,
        component:  initWelcome
    },
    {
        path: /\/step-1/,
        component:  initStep
    },
    {
        path: /\/thankyou/,
        component:  initThankyou
    },
    
]

//Creamos la funcion principal del enrutadoro donde pondremos el div.root
export function initRouter(container: Element){ // los parametros son por que el contenedor que recibe es de tipo HTMLElement
    //Creamos una funcios que nos permitira navegar entre las paginas
    function goTo(path){
        history.pushState({}, "", path) // history.pushState() cambia la URL en la barra del navegador sin recargar la página.
        //llamamos a handleRoute para que muestre la pagina correcta
        handleRoute(path)
    }
    //Esta funcion se encarga de encontrar la pagina correcta de la ruta y mostrarla 
    function handleRoute(route){
        // console.log("El handleRoute recibió una nueva ruta", route);
        //iteramos sobre cada elemento de nuetra pagina con el parametro route
       
        for(const r of routes){ 
            //si ahi alguna ruta conocida seguigos
            if(r.path.test(route)){
                //si tenemos la ruta llamamos a la función goTo para que podamos navegar
                const el = r.component({goTo: goTo});
                
                //limpiamos el contenedor 
                //si ahi algun elemento de la pagina anterior lo eliminamos 
                if(container.firstChild){
                    container.firstChild.remove(); //removemos el contenido si encontramos 
                }
                container.appendChild(el)// sino añadimos la página
            }
        }
    }


    // 1. Maneja la ruta inicial: Cuando la página carga, llamamos a handleRoute
    // con la ruta actual del navegador (location.pathname) para mostrar la primera vista.
    handleRoute(location.pathname);

    // 2. Escucha los cambios en el historial: El evento "popstate" se dispara cuando el usuario
    // usa los botones de "atrás" o "adelante" del navegador. Al escucharlo, nos aseguramos
    // de que nuestra app reaccione y muestre la página correcta.
    window.addEventListener("popstate", () => handleRoute(location.pathname));

}