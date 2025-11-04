import { describe, expect, test } from "vitest";
import { MyAwesomeApp } from "./../MyAwesomeApp";
import { render, screen } from "@testing-library/react";

describe("MyAwesomeApp", () => { //describe() sirve para agrupar varios tests que tienen relación entre sí.
    test("should render firstName and lastName", () => {
        // 🔹 'container' contiene todo el HTML que genera MyAwesomeApp al renderizarse
        // 🔹 Sirve para inspeccionar o buscar elementos dentro del componente

        // 🔹 render() → Renderiza el componente MyAwesomeApp en un DOM de prueba        
        const { container } = render(<MyAwesomeApp />); 
        // console.log(container.innerHTML);



        // 🔹 Buscamos los elementos <h1> y <h3> dentro del HTML renderizado
        const h1 = container.querySelector('h1');
        const h3 = container.querySelector('h3');



        // 🔹 Comprobamos que el texto dentro de <h1> y <h3> contengan "Gerard" y "España"
        expect(h1?.innerHTML).toContain('Gerard');
        expect(h3?.innerHTML).toContain('España');
        // expect(...) → decimos qué valor queremos comprobar 
    });

    test("should render firstName and lastName - screen", () => {
        render(<MyAwesomeApp />); // 🔹 Renderizamos el componente MyAwesomeApp en un DOM de prueba

        screen.debug(); // 🔹 Muestra en la POWERSHELL todo el HTML renderizado del componente, Útil para inspeccionar qué se ha renderizado antes de hacer los expect
        
        const h1 = screen.getByTestId('first-name-title'); // 🔹 Buscamos el elemento por su testId "first-name-title" 
        
        expect(h1.innerHTML).toContain('Gerard');// 🔹 Comprobamos que el contenido del elemento contenga "Gerard"      
    });
});



/* 
https://testing-library.com/   se usa para hacer test a los componentes de react. Si no es ningun componente con VITEST se puede hacer sin el testing-library


        👉 container
Es el nodo raíz del HTML renderizado del componente.
En otras palabras, es como si Testing Library hubiera creado un <div> invisible en el DOM y dentro metiera tu componente.
Si haces console.log(container), verás el HTML que genera tu componente (<div>, <h1>, <p>, etc.).


        👉  render()
    la función render() (de Testing Library) se encarga de:
    Crear un entorno de prueba (un pequeño DOM virtual).
    Renderizar tu componente dentro de ese DOM.
    Devolver un objeto con herramientas que te permiten inspeccionar lo que se ha renderizado.
    Ese objeto que devuelve render() tiene varias propiedades, por ejemplo:

                container: /<div> que contiene el HTML del componente 
                getByText:  función para buscar texto 
                getByRole:  función para buscar elementos por rol 
  .             ..otras

  
  =================================================================================================
  =================================================================================================
                            DIFERENCIAS ENTRE .toBe y .toContain
  =================================================================================================
  =================================================================================================

    🔹 toBe

    Comprueba igualdad estricta (===).
    El valor debe ser exactamente igual (tipo y contenido).

    expect(2 + 2).toBe(4);          // ✅ Pasa
    expect("Hola").toBe("Hola");    // ✅ Pasa
    expect("Hola").toBe("hola");    // ❌ Falla (diferente mayúscula)



    🔹 toContain

    Comprueba si un valor está “contenido dentro” de otro.
    Se usa mucho con strings o arrays.
    No necesita que sea exactamente igual, basta con que aparezca dentro.

    expect("Hola Gerard").toContain("Gerard");   // ✅ Pasa
    expect([1, 2, 3]).toContain(2);             // ✅ Pasa
    expect("Hola").toContain("ola");            // ✅ Pasa (substring)

*/
