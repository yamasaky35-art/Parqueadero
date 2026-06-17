import { BrowserRouter, Routes, Route } from "react-router-dom";

import HomePage from "./pages/HomePage";
import LoginPage from "./pages/LoginPage";
import AdminPage from "./pages/AdminPage";
import VigilantePage from "./pages/VigilantePage";
import UsuarioPage from "./pages/UsuarioPage";
import RegisterPage from "./pages/RegisterPage";

function App() {
  return (
    <BrowserRouter>
      <Routes>

        {/* Página principal */}
        <Route path="/" element={<HomePage />} />

        {/* Login */}
        <Route path="/login" element={<LoginPage />} />

        {/* Registro */}
        <Route path="/registerPage" element={<RegisterPage />} />

        {/* Roles */}
        <Route path="/admin" element={<AdminPage />} />
        <Route path="/vigilante" element={<VigilantePage />} />
        <Route path="/usuario" element={<UsuarioPage />} />

      </Routes>
    </BrowserRouter>
  );
}

export default App;