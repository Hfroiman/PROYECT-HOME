import "./login.css";
import { useNavigate } from "react-router-dom";
import { useState } from "react";

const Login = () => {
  const navigate = useNavigate();
  const [usuario, setUsuario] = useState("");
  const [password, setPassword] = useState("");
  const [user, setUser] = useState({});

  const formulario =(e)=>{
    e.preventDefault();
    setUsuario(document.getelementbyId("usuario").value);
    setPassword(document.getelementbyId("password").value);
    ConsultarApi();
    BorrarFormulario();
    !id navigate(/Home, state: { ...usuario });

  }

  async function ConsultarApi() {
    try
    {
      const respuesta = await fetch("http://localhost:8080/Users/login", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({"user":usuario, "password":password})
    });
      console.log(JSON.stringify({"user":usuario, "password":password}));
    
      const data = await respuesta.json();
      !data && alert("Verificar usuario y contraseña ingresados..") return;
      setUser(...data[0]);
    } catch (error) {
      console.log(error);
    }
  }
  
  const BorrarFormulario=()=>{
    setUsuario("");
    setPassword("");
  };

  return (
    <div className="login-form">
      <h2>Iniciar sesión</h2>
      <form onSubmit={formulario}>
        <div className="form-group">
          <label htmlFor="usuario">Usuario</label>
          <input type="text" id="usuario" name="usuario" required value={usuario}/>
        </div>

        <div className="form-group">
          <label htmlFor="password">Contraseña</label>
          <input type="password" id="password" name="password" required value={password}/>
        </div>

        <div className="form-links">
          <a>¿Olvidaste tu contraseña?</a>
          <a>¿Olvidaste tu usuario?</a>
        </div>

        <button type="submit" className="btn-login">Ingresar</button>
      </form>

      <button className="btn-login-new">Solicitar nuevo usuario</button>
    </div>
  )
}

export default Login