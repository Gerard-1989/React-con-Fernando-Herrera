import { useState } from "react";
// import './ItemCounter.css'
import styles from './ItemCounter.module.css';



// Definimos las props que recibe el componente
interface ItemCounterProps {
    name: string; 
    quantity?: number; // quantity es opcional (?) 
}

export const ItemCounter = ({ name, quantity = 0 }: ItemCounterProps) => {  // "Las props que recibe ItemCounter tienen que seguir la plantilla ItemCounterProps"
    // Creamos un estado "count" inicializado con la cantidad que nos pasan o sino sera 0
    const [count, setCount] = useState(quantity);

    // Función para aumentar el contador
    const handleAdd = () => {
        setCount(count + 1); // Suma 1 al valor actual
    };

    // Función para disminuir el contador
    const handleSubtrack = () => {
        if (count === 1) return; // No permitimos valores negativos
        setCount(count - 1); // Resta 1 al valor actual
    };

    return (
        
        // En vez de className="itemRow", usamos className={styles.itemRow}
        // Esto enlaza con la clase .itemRow del archivo .module.css
        <section className={styles.itemRow}


            // ESTO SERIA OTRA FORMA DE PONER EL CSS
            
            // style={{
            //     display: "flex",
            //     alignItems: "center", 
            //     gap: 10,
            //     marginTop: 10,
            // }}
        >

          {/* 
                  styles.itemRow → cuando el nombre de la clase no tiene guiones
                  styles['item-text'] → cuando el nombre tiene guiones o caracteres especiales 
          */}
            <span className={styles['item-text']}
                style={{
                    color: count === 1 ? 'red' : 'black',  // Si count es 1, el color será rojo; si no, será negro  
                }}
            >
                {name} {/* Aquí usamos JSX: mostramos la variable "name" */}
            </span>

            {/* Botón para sumar */}
            <button onClick={handleAdd}>+1</button>

            {/* Mostramos el valor actual del contador */}
            <span>{count}</span>
            {/* Notas: 
                - {count} → mezcla JS dentro del JSX
                - Se actualiza automáticamente cuando cambia el estado
            */}

            {/* Botón para restar */}
            <button onClick={handleSubtrack}>-1</button>
        </section>
    );
};
