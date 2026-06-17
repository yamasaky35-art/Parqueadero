function RegisterPage() {

  return (
    <div className="container">

      <div className="card">

        <h1>Registro</h1>

        <form>

          <input
            type="text"
            placeholder="Nombre Completo"
          />

          <input
            type="email"
            placeholder="Correo"
          />

          <input
            type="password"
            placeholder="Contraseña"
          />

          <select>

            <option>
              Seleccione Rol
            </option>

            <option value="usuario">
              Usuario
            </option>

            <option value="vigilante">
              Vigilante
            </option>

          </select>

          <button>
            Registrarse
          </button>

        </form>

      </div>

    </div>
  );
}

export default RegisterPage;