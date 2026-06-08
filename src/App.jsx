//1. Importamos la memoria: 'useState' para recordar datos
import { useState } from "react";

function App(){
  //Zona de memoria (Estados)

  //Memoria 1: Lo que el usuario escribe en el input
  //Empieza con un texto vacio
  const[textoInput, setTextoInput0] = useState("");
  //Memoria 2: La lista oficial de tareas Guardadas
  //Empieza como un array vacio[]
  const[ListaTareas, setListaTareas] = useState([])

  //Zona Logica
  const manejarClick =() =>{
    //Seguridad: Si el input esta vacio o solo tiene espacios
    if(textoInput.trim() === "")return;
    //MAGIA REACT: Cogemos la lista vieja (... listaTareas y la pegamos)
    setListaTareas([...ListaTareas, textoInput]);
    //Limpiamos el input dejandolo vacio para la siguiente tarea
    setTextoInput0("");
  };

  //Zona Visual (Lo que ve el usuario)
  return(
    <main className="contenedor-app">
      <h1>Entrenamiento de Memoria</h1>
      {/*ZONA DE ENTRADA DE DATOS*/}
      <div className="caja-formulario">
        <input type="text"
        placeholder="Escriba una tarea ..."
        value={textoInput}// conectamos el imput a la memoria 1
        //Cada pulsacion de tecla actualiza la memoria 
        onChange={(e)=>setTextoInput(e.target.value)}
        />
        <button onClick={manejarClick}>Añadir Tarea</button>
        {/*ZONA DE SALIDA (LA IMPRESORA)*/}
        <ul className="caja-lista">
        {/*Si la lista esta vacia. mostrando un mensaje amistoso*/}
        {ListaTareas === 0 ?(
          <p className="mensaje-vacio">No hay tareas. ¡Añade una!</p>
        ):(
          //Usamos .map() para fabricar un <li> por cada tarea guardada
          ListaTareas.map((tarea, indice)=>(
            <li key={indice} className="tara-item"></li>
          ))
        )}
        </ul>
      </div>
    </main>
  )
}