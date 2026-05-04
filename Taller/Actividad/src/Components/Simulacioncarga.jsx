import { useState, useEffect } from "react";

function Simulacioncarga() {
  const [mensaje, setMensaje] = useState("Cargando datos del sistema...");

  useEffect(() => {
    
    console.log("El componente Simulacioncarga se ha cargado");


    setTimeout(() => {
      setMensaje("Sistema listoo");
    }, 5000);

  }, []);

  return (
    <div>
      <h2>{mensaje}</h2>
    </div>
  );
}

export default Simulacioncarga;