import { render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, test, vi } from "vitest";
import { FirstStepsApp } from "../FirstStepsApp";
// import { ItemCounter } from "../shopping/ItemCounter";
//  Cuando haces un vi.mock("../shopping/ItemCounter", ...), Vitest ya se encarga de interceptar todas las importaciones a ese módulo. Así que no necesitas tenerlo importado.




// vi.fn() significa literalmente “crear una función simulada” (mock function). "No uses el ItemCounter real, usa este falso (mockItemCounter)"
//    - cuántas veces se llama
//    - con qué datos se llama
//    - qué devuelve
const mockItemCounter = vi.fn((_props: unknown) => { // puse _ en las props para q TS no se queje xd
    return <div data-testid="ItemCounter" />;
});



// 🚧 Reemplazamos el módulo real "../shopping/ItemCounter"
//    por una versión simulada que usa nuestro mockItemCounter.
//    Esto hace que cuando FirstStepsApp intente importar ItemCounter,
//    en realidad use este componente falso.
vi.mock("../shopping/ItemCounter", () => ({
    ItemCounter: (props: unknown) => mockItemCounter(props),
}));



/* 
            vi.mock() = Reemplaza el módulo ItemCounter por algo “falso” o simulado. Permite que probemos FirstStepsApp sin depender de la lógica real de ItemCounter.

  vi.mock("../shopping/ItemCounter", () => ({
     ItemCounter: (props: unknown) => <div data-testid="ItemCounter" name={props.name} quantity={props.quantity}/>,

      ItemCounter: Es el nombre del componente que estamos “mockeando”. Le decimos a Vitest: “cuando alguien importe ItemCounter, usa lo que voy a definir aquí en lugar del original”.

    <div data-testid="ItemCounter" />  Es un identificador que nos permite localizar este div en el test
   "Cada vez que alguien importe <ItemCounter />, en vez de usar el original, usa este componente falso que devuelve un <div> simple con data-testid"
  }));
*/



describe("FirstStepsApp", () => {
    afterEach(() => { // 🔹 afterEach() se ejecuta automáticamente después de cada test.
        vi.clearAllMocks();   // 🔹 vi.clearAllMocks() limpia el historial de llamadas de todos los mocks.
         //    (así cada test empieza "desde cero" sin datos del anterior)
    });

    test("should match snapshot", () => {
        const { container } = render(<FirstStepsApp />);
        // container = “Renderiza el componente <FirstStepsApp /> en un DOM de prueba y guárdame en container el HTML que se genera.”
        expect(container).toMatchSnapshot();
    });
    test("debería mostrar el número correcto de componentes itemcounter", () => {
        render(<FirstStepsApp />);

        const itemCounters = screen.getAllByTestId("ItemCounter");
        // 🔍 Buscamos todos los elementos que tienen el data-testid="ItemCounter".

        expect(itemCounters.length).toBe(3);
        // ✅ Comprobamos que hay exactamente 3 componentes renderizados.

        // screen.debug();
        // 🖥️ Muestra en la consola del test el HTML que se generó (útil para depurar).
    });

    test("deberia renderizar ItemCounter con las props correctas", () => {
        render(<FirstStepsApp />);

        expect(mockItemCounter).toHaveBeenCalledTimes(3); // ¿Cuántas veces se llamo? (3)
        expect(mockItemCounter).toHaveBeenCalledWith({   // ¿Con qué datos? (con las props, name y quantity)
            name: "Playstation 5", 
            quantity: 1,
        });
        expect(mockItemCounter).toHaveBeenCalledWith({
            name: "XBOX 360",
            quantity: 2,
        });
        expect(mockItemCounter).toHaveBeenCalledWith({
            name: "GameBoy Color",
            quantity: 8,
        });
    });
});

/*
                          Resultado final:

                                 Cuando en FirstStepsApp escribimos <ItemCounter />, en el test no se renderiza el ItemCounter real, sino este <div> ficticio.

                                 No toca ni añade nada al componente real, solo lo sustituye temporalmente en el entorno de test.

        💡💡Cada vez que FirstStepsApp intente renderizar <ItemCounter />, en realidad se renderiza un <div> vacío con data-testid.
 
        💡💡 Esto evita que los tests fallen por detalles internos de ItemCounter.

        💡💡 Nos permite probar solo FirstStepsApp de forma aislada.


*/
