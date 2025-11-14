// 🔹 Importamos desde Vitest las funciones necesarias para hacer pruebas
import { describe, expect, test } from "vitest";

// 🔹 Importamos la función 'add' que queremos probar (desde nuestro archivo math.helper)
import { add, divide, multiply, subtract } from "./math.helper";



//describe() sirve para agrupar varios tests que tienen relación entre sí.
describe("suma", () => {
    // 🔹 Definimos una prueba con 'test'.
    // El primer parámetro es el título que describe lo que la prueba debe hacer.
    // El segundo parámetro es una función que ejecuta la prueba.
    test("el resultado deberia ser 3", () => {
        //! Preparar (Arrange)
        const a = 1;
        const b = 2;

        //! Actuar (Act)
        // 🔹 Llamamos a la función 'add' pasando 1 y 1
        const result = add(a, b);

        console.log({ result });

        //! Afirmar (Assert)
        expect(result).toBe(a + b);
        // 🔹 Aquí viene la parte más importante:
        // 'expect()' comprueba el resultado que queremos validar.
        // 'toBe()' verifica que sea exactamente igual (===) al valor esperado.
    });
});

describe("numero negativo", () => {
    test("el resultado deberia ser -20", () => {
        const a = -40;
        const b = -20;
        const result = subtract(a, b);

        console.log({ result });

        expect(result).toBe(a - b);
    });
});

describe("multiplicacion", () => {
    test("el resultado deberia ser 50", () => {
        const a = 5;
        const b = 10;

        const result = multiply(a, b);

        console.log({ result });

        expect(result).toBe(a * b);
    });
    describe("dividir", () => {
        test("el resultado deberia ser 4", () => {
            const a = 20;
            const b = 5;

            const result = divide(a, b);

            console.log({ result });

            expect(result).toBe(a / b);
        });
    });
});

//https://testing-library.com/
