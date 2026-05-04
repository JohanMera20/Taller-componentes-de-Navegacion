import { useNavigate } from "react-router-dom";

function Contactos() {
  const navigate = useNavigate();

  return (
    <div>
      <h1>Contactos</h1>
      <p>Información del sistema de enfermería</p>

      <p>Clínica: SENA Salud Cauca</p>
      <p>Dirección: Popayán, Cauca</p>
      <p>Teléfono: 312 456 7890</p>
      <p>Correo: contacto@senasalud.com</p>

      <button onClick={() => navigate("/")}>
  Volver al Inicio
</button>
    </div>
  );
}

export default Contactos