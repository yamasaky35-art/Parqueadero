import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import "../styles/Login.css";

function LoginPage() {

  const [correo, setCorreo] = useState("");
  const [password, setPassword] = useState("");

  const navigate = useNavigate();

  const iniciarSesion = (e) => {
    e.preventDefault();

    // Usuarios de prueba

    if (correo === "admintomas@parqueadero.com" && password === "1234") {
      navigate("/admin");
    }

    else if (correo === "vigilante@parqueadero.com" && password === "1234") {
      navigate("/vigilante");
    }

    else if (correo === "usuario@parqueadero.com" && password === "1234") {
      navigate("/usuario");
    }

    else {
      alert("Credenciales incorrectas");
    }
  };

  return (
    <div className="container">

      <div className="card">

        <h1>SafeFlow</h1>

        <p>Inicia sesión para continuar</p>

        <form onSubmit={iniciarSesion}>

          <input
            type="email"
            placeholder="Correo"
            value={correo}
            onChange={(e) => setCorreo(e.target.value)}
          />

          <input
            type="password"
            placeholder="Contraseña"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          <button type="submit">
            Ingresar
          </button>

        </form>

        <p style={{ marginTop: "15px" }}>
          ¿No tienes cuenta?{" "}
          <Link to="/RegisterPage">
            Regístrate
          </Link>
        </p>

      </div>

    </div>
  );
}

export default LoginPage;