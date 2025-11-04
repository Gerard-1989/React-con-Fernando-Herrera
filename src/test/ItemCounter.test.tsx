import { render, screen } from "@testing-library/react";
import { describe, expect, test } from "vitest";
import { ItemCounter } from "../shopping/ItemCounter";

describe("ItemCounter", () => {
    test("deberia renderizar con valores por defecto", () => {
        const name = "Test item"; // Este valor de 'Test item' → es solo un ejemplo para comprobar que el componente muestra la prop correctamente.

        //! Lo que realmente estamos comprobando no es que 'Test item' exista en el código del componente,
        //! sino que la prop `name` que le pasamos se muestre correctamente en la UI.

        render(<ItemCounter name={name} />);
        // 🔹 Renderizamos el componente con la prop 'name'
        // La parte clave es name={name} porque es la prop que el componente usa para mostrar el texto.
        // Tot el test gira en torno a comprobar que ItemCounter renderiza esa prop correctamente

        // screen.debug(); 🔹 Muestra en la consola (PowerShell) todo el HTML renderizado del componente. Útil para ver qué se ha renderizado antes de los expect.

        expect(screen.getByText(name)).toBeDefined();
        // 🔹 `toBeDefined()` verifica que la variable o elemento no sea undefined
        //    En este caso, nos asegura que `screen.getByText(name)` ha encontrado un elemento** en el DOM.

        expect(screen.getByText(name)).not.toBeNull();
        // 🔹 Comprueba que el elemento existe en el DOM y no es null
    });

    test("debería renderizarse con una cantidad personalizada", () => {
        const name = "Test item"; // Este valor de 'Test item' → es solo un ejemplo para comprobar que el componente muestra la prop correctamente.
        const quantity = 10; // Este valor de 10 → es solo un ejemplo para comprobar que el componente muestra la prop correctamente.

        //! Lo que realmente estás buscando no es literalmente el número 10 en el código del componente, sino:
        //! Que la prop quantity que le pasas al componente se muestre correctamente en la UI.

        render(<ItemCounter name={name} quantity={quantity} />);
        // 🔹 La parte clave es name={name} y quantity={quantity} porque son las props
        //    que el componente usa para mostrar el texto y la cantidad respectivamente.
        // 🔹 Todo el test gira en torno a comprobar que ItemCounter renderiza esas props correctamente.

        // screen.debug(); 🔹 Muestra en la consola (PowerShell) todo el HTML renderizado del componente. Útil para ver qué se ha renderizado antes de los expect.

        expect(screen.getByText(quantity)).toBeDefined();
        // 🔹 Buscamos un elemento que muestre la cantidad
        // 🔹 `toBeDefined()` verifica que el elemento existe y no es undefined
    });
});
