import { describe, expect, test } from "vitest";
import { ItemCounter } from "../shopping/ItemCounter";
import { fireEvent, render, screen } from "@testing-library/react";

describe("ItemCounter", () => {
    test("Test de disparar Eventos, deberia incrementar el COUNT +1 cuando el button es presionado", () => {
        render(<ItemCounter name={"Test item"} quantity={1} />);
        // 🔹 Renderizamos el componente con 'name' y 'quantity' inicial en 1
        // 🔹 Así tenemos algo visible para probar la interacción

        const [buttonAdd] = screen.getAllByRole("button");
        //  Como devuelve un array, usamos desestructuración para coger el primero
        // [buttonAdd] → usa desestructuración, es decir, se queda solo con el primer botón del array (el de la izquierda).
        // screen Sirve para buscar elementos en el DOM (el HTML que se genera al hacer render(). screen.getAllByRole("button");  // busca TODOS los botones

        fireEvent.click(buttonAdd);
        // 🔹 Simulamos un clic en el botón, como si el usuario pulsara en él
        // 🔹 Esto debería ejecutar la función del botón (por ejemplo, aumentar el contador)

        expect(screen.getByText("2")).toBeDefined();
        // 🔹 Buscamos si en pantalla hay un elemento con el texto "2"
        // 🔹 Si existe, el test pasa; si no, el test falla

        // Cómo “ver” el valor actual en consola (modo visual)   =   screen.debug()
    });

    test("prueba del button subtrack -1", () => {
        render(<ItemCounter name={"Test item"} quantity={6} />);
        // name={"Test item"}→ Es una prop obligatoria del componente. Aquí se lo damos con el valor "Test item" solo para hacer una prueba (no tiene que ser un valor real).
        // 🔹 Renderizamos el componente con una cantidad inicial de 6

        // 🔹 Obtenemos el botón de restar (-1)
        const buttonSubtrack = screen.getAllByRole("button")[1];
        //! const [, buttonSubtrack] = screen.getAllByRole('button');  Tambien se puede hacer asi, saltando el primer array.
        // getAllByRole("button") busca todos los botones en el DOM
        // [1] indica que queremos el segundo (el de restar)

        fireEvent.click(buttonSubtrack);
        // fireEvent → es una herramienta de Testing Library que sirve para simular acciones del usuario (clics, escribir, pasar el ratón, etc.).
        // simula un clic real del usuario en ese botón, provocando que se ejecute la lógica que tenga asociada (por ejemplo, restar 1 al contador).

        // 🔹 Comprobamos que el contador muestra ahora el número 5
        expect(screen.getByText("5")).toBeDefined();
        // Si existe un elemento con el texto "5", el test pasa ✅

        screen.debug()
    });
});
