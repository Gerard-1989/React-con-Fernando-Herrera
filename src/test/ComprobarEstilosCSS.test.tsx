import { render, screen } from "@testing-library/react";
import { describe, expect, test } from "vitest";
import { ItemCounter } from "../shopping/ItemCounter";

describe("comprobar estilos CSS", () => {
    test("deberia cambiar a rojo cuando sea 1", () => {
        const quantity = 1;
        const name = "Test Item";
        render(<ItemCounter name={name} quantity={quantity} />);

        const buscamosElSpan = screen.getByText(name);
        // 🔹 Buscamos un elemento en el DOM cuyo texto visible sea exactamente "Test Item". (le hemos dado ese nombre solo aqui en el TEST para buscarlo mas facil)
        // 🔹 Esto funciona porque el prop 'name' se renderiza como {name} dentro del <span>.

        //  console.log(buscamosElSpan.style.color); 🔹 Mostramos en consola el color inline del <span>. Útil para depuración.

        expect(buscamosElSpan.style.color).toBe("red");
        // 🔹 Comprobamos que el color sea rojo cuando quantity === 1.
        // 🔹 Esto valida el estilo dinámico definido en tu componente.

        screen.debug();
    });
});


/*
            Regla simple para decidir:

                        Valores exactos primitivos: toBe():

                        expect(2 + 2).toBe(4);      // ✔ pasa
                        expect("hola").toBe("hola"); // ✔ pasa;
                        expect([1,2]).toBe([1,2]);   // ❌ falla, porque arrays no son el mismo objeto 
                        (Aunque los dos arrays tengan los mismos elementos, son objetos distintos en memoria, así que toBe falla. usar toEqual();)
                        
                        
                        Que algo contenga un valor: toContain():
                                                
                        expect([1,2,3]).toContain(2);       // ✔ pasa
                        expect("hola mundo").toContain("ola"); // ✔ pasa



*/
