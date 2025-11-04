import { describe, expect, test } from "vitest";
import { MyAwesomeApp } from "./../MyAwesomeApp";
import { render } from "@testing-library/react";

describe("MyAwesomeApp", () => { //describe() sirve para agrupar varios tests que tienen relación entre sí.
    test("should match snapshot", () => {
        const { container } = render(<MyAwesomeApp />); // 🔹 Renderizamos el componente MyAwesomeApp en un DOM de prueba
        // 🔹 container es la propiedad estándar que devuelve render() con el HTML del componente renderizado.

             // container = el HTML que se crea al renderizar el componente.
             // Lo puedes usar para mirar o buscar cosas dentro del componente.
            // Es como el “contenedor” del componente en el test.

        expect(container).toMatchSnapshot();
        // 🔹 expect(container).toMatchSnapshot() → Compara el HTML generado con un "snapshot" guardado previamente (como una foto)
        // 🔹 Si el HTML cambia, el test fallará, indicando que algo cambió en el componente, si quisieras guardar los cambios presiona U en la terminal
        // 🔹 Útil para detectar cambios inesperados en la UI
    });
});


/*

expect(...) → decimos qué valor queremos comprobar (en este caso, container, todo el HTML del componente).


.toMatchSnapshot() → compara ese valor con un archivo (__snapshots__) de snapshot guardado la primera vez que corriste el test. 
        Si coinciden, el test pasa.
        Si diferencias, el test falla y te muestra qué cambió en la UI.

*/
