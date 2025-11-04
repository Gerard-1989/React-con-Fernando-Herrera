import type { CSSProperties } from "react";
                                              // ¿ Por qué no lo hardcodeamos ? (<h1>Gerard</h1> <h3>España</h3> etc...)

                                // Mantener los valores en variables arriba hace que el JSX sea más limpio y legible.

                                // Si mañana cambias tu nombre o tu lista de juegos, solo cambias la variable, no el JSX.

                                // Facilita reutilizar esos datos en más de un lugar.

    // 💡 Tip extra:
    //   Si tienes muchos datos, puedes incluso crear un objeto user que tenga todo y luego hacer user.firstName, user.myFavGames, etc. Así tu JSX queda todavía más ordenado.


    
const firstName = "Gerard";
const lastName = "España ";

const myFavGames = ["PUBG", "LOL", "VALORANT"];

const isActive = true;

const address = {
    zipCode: "123456",
    city: "Barcelona",
};

const myStyle: CSSProperties = {
    backgroundColor: 'red',
    borderRadius: 30,   
    marginTop: 70,
    padding: 50,
};

export function MyAwesomeApp() {    
    return (
        <>
            <h1 data-testid="first-name-title">{firstName}</h1>
            <h3>{lastName}</h3>

            <p>{myFavGames.join(", ")}</p>
            {/* join(", ") → une los elementos separados por coma y espacio. */}

            <h2>{isActive ? "Si, estoy activo" : "No estoy activo"}</h2>
            {/* 🔹 si 'isActive' es true muestra "Si, estoy activo", si no muestra "No estoy activo". */}

            <p>{ 2 + 2 }</p>

            <p style={myStyle}>{JSON.stringify(address)}</p>
            {/* JSON.stringify() → convierte un objeto a texto. */}
            {/* Si tú escribieras directamente {address} dentro del JSX, React no sabría cómo mostrarlo, porque un objeto no se puede imprimir en pantalla directamente. */}
        </>
    );
}
