import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { FirstStepsApp } from "./FirstStepsApp";
import { MyAwesomeApp } from "./MyAwesomeApp";



createRoot(document.getElementById("root")!).render( // Le digo a React que dibuje mi aplicación dentro del elemento del HTML que tiene el id root.
    <StrictMode>
        <FirstStepsApp />
        {/* <MyAwesomeApp /> */}
    </StrictMode>
);
//<StrictMode> es una herramienta de ayuda que da React para detectar posibles errores o malas prácticas en tu código mientras estás desarrollando (no en producción).
