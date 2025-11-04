import { ItemCounter } from "./shopping/ItemCounter";


interface ObjetoDentroDelCarrito {
    productName: string;
    cantidad: number;
}

const itemInCart: ObjetoDentroDelCarrito[] = [  // itemInCart es un array de objetos que deben tener exactamente las propiedades y tipos definidos en ObjetoDentroDelCarrito
    { productName: "Playstation 5", cantidad: 1 },
    { productName: "XBOX 360", cantidad: 2 },
    { productName: "GameBoy Color", cantidad: 8 },
];

export function FirstStepsApp() {
    return (
        <>
            <h1>Carrito de compra</h1>

            {
                // Las llaves {} en JSX sirven para "meter código de JavaScript" dentro del HTML-like JSX.
                // Aquí queremos recorrer un array y generar componentes dinámicamente, por eso usamos {}.

                itemInCart.map(({ productName, cantidad }) => (
                    // 🔹 Por cada elemento (objeto) del array itemInCart,
                   // se crea un nuevo componente <ItemCounter>.

                    <ItemCounter
                        key={productName} // key ayuda a React a identificar cada componente de la lista
                        name={productName} // "name" es lo que el componente espera. Le damos el valor que viene del objeto, que se llama "productName".
                        quantity={cantidad} // "quantity" es lo que el componente espera. Le damos el valor que viene del objeto, que se llama "cantidad".
                    />

                    //   Cuando hacemos name={productName}, estamos diciendo:
                    //     “Oye ItemCounter, aquí tienes una caja llamada name y le meto el valor 'Playstation 5'”.
                ))
            }

            {/* <ItemCounter name="PlayStation 5" quantity={1}/>
                <ItemCounter name="XBOX 360" quantity={2}/>
                <ItemCounter name="GameBoy Color" quantity={3}/> */}
        </>
    );
}
