import { useState } from "react";

function Registrousuario() {
  const [nombre, setNombre] = useState("");

  return (
    <div>
      <h2>Ingrese su nombre</h2>

      <input
        type="text"
        placeholder="Escriba su nombre"
        value={nombre}
        onChange={(e) => setNombre(e.target.value)}
      />

      <p>Nombre: {nombre}</p>
    </div>
  );
}


export default Registrousuario