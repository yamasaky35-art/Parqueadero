import { Link } from "react-router-dom";
import "../styles/Home.css";
import parqueaderoImg from "../assets/entrada-parqueadero.png";

function HomePage() {
  return (
    <div className="home-container">
      <header className="hero">

        <div className="hero-text">
          <h1>SafeFlow</h1>

          <p>
            Sistema inteligente para la gestión de parqueaderos en conjuntos
            residenciales. Controla el ingreso y salida de vehículos,
            administra usuarios y consulta la disponibilidad de espacios
            de manera rápida y segura en conjuntos residenciales.
          </p>

          <Link to="/login">
            <button className="btn-ingresar">
              Ingresar
            </button>
          </Link>
        </div>

        <div className="hero-image">
          <img
            src={parqueaderoImg}
            alt="Entrada del parqueadero"
            className="hero-img"
          />
        </div>

      </header>

      <section className="info-section">

        <h2>¿Qué ofrece SafeFlow?</h2>

        <p className="info-description">
          Una solución moderna para optimizar la administración y seguridad
          de los parqueaderos residenciales.
        </p>

        <div className="cards">

          <div className="card">
            <h3>Control Vehicular</h3>
            <p>
              Registro de entradas y salidas de vehículos en tiempo real.
            </p>
          </div>

          <div className="card">
            <h3>Gestión de Cupos</h3>
            <p>
              Consulta inmediata de espacios disponibles y ocupados.
            </p>
          </div>

          <div className="card">
            <h3>Seguridad</h3>
            <p>
              Acceso controlado para administradores, vigilantes y usuarios.
            </p>
          </div>

        </div>

      </section>

      <footer className="footer">
        <p>© 2025 SafeFlow - Sistema de Gestión de Parqueaderos</p>
      </footer>
    </div>
  );
}

export default HomePage;