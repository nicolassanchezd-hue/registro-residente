import { useState } from "react";

export default function App(){
  const [registros,setRegistros]=useState([]);
  const [categoria,setCategoria]=useState("");

  function add(){
    if(!categoria) return;
    setRegistros([...registros,{categoria}]);
    setCategoria("");
  }

  return (
    <div style={{padding:20,fontFamily:"Arial"}}>
      <h2>Registro Residente</h2>

      <select value={categoria} onChange={e=>setCategoria(e.target.value)}>
        <option value="">Seleccionar</option>
        <option>TC cerebro</option>
        <option>RM cerebro</option>
        <option>RX columna</option>
      </select>

      <button onClick={add} style={{marginLeft:10}}>Agregar</button>

      <h3>Registros</h3>
      {registros.map((r,i)=>(<div key={i}>{r.categoria}</div>))}

      <h3>Total: {registros.length}</h3>
    </div>
  );
}
