import { useNavigate } from "react-router-dom";

function Inicio() {
  const navigate = useNavigate();

  return (
    <div>
      <h2>Sistema de simulaciion de enfermeria</h2>
      <p>Bienvenido al sitema</p>
      <p>De click en el botón para ir a Contactos</p>
      <button onClick={() => navigate("/contactos")}>
        Ir a Contactos
      </button>
    </div>
  );
}

export default Inicio;