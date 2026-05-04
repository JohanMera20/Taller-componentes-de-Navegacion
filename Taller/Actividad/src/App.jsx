

import { BrowserRouter, Routes, Route } from "react-router-dom";

import Registrousuario from "./Components/Registrousuario";
import Simulacioncarga from "./Components/Simulacioncarga";
import Inicio from "./Components/Inicio";
import Contactos from "./Components/Contactos";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        
        */pagina inicio*/
        <Route
          path="/"
          element={
            <>
              <h3>
                Almacenar el nombre de un usuario y mostrarlo en pantalla
              </h3>
              <Registrousuario />

              <h3>Simulación de carga de datos</h3>
              <Simulacioncarga />

              <Inicio />
            </>
          }
        />

        {/* Página contactos */}
        <Route path="/contactos" element={<Contactos />} />

      </Routes>
    </BrowserRouter>
  );
}

export default App;   
