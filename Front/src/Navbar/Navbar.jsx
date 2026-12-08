import { useEffect, useState } from 'react'
import './navbar.css'
import { NavLink } from 'react-router-dom'

const Navbar = () => {
  const [user, setUser] = useState();

  useEffect(()=>{
            const obtenerPersonaje = async () => {
            try {
                const response = await fetch(
                    'https://thesimpsonsapi.com/api/characters/5'
                );
                const data = await response.json();
                
                setUser(data.name);
            } catch (error) {
                console.log(error);
            }
        };
        obtenerPersonaje();
  },[])
  return (
    <div className="navbar-body">
      <section className='navbar-title'>
        <img className='navbar-title-img' src="https://previews.123rf.com/images/123vector/123vector1710/123vector171000262/88320161-illustration-of-home-icon-on-white-background.jpg" alt="" />
        <h5 className='navbar-title-h'>Mi Hogar</h5>
      </section>

      <section className='navbar-list'>
        <button className='btn-list' type='button'><NavLink className="navlink1" to="/Home">INICIO</NavLink></button>
        <button className='btn-list' type='button'><NavLink className="navlink1" to="/Homework">TAREAS</NavLink></button>
        <button className='btn-list' type='button'><NavLink className="navlink1" to="/Members">MIEMBROS</NavLink></button>
        <button className='btn-list' type='button'><NavLink className="navlink1" to="/Profile">PERFIL</NavLink></button>
        <button className='btn-list' type='button'><NavLink className="navlink1" to="/Home">CONFIGURACION</NavLink></button>
      </section>

      <section className='navbar-profile'>
        <NavLink className="navlink1" to="/Profile">
          <img className='navbar-profile-img'src="https://w7.pngwing.com/pngs/946/556/png-transparent-computer-icons-login-user-profile-client-smiley-%D0%B7%D0%BD%D0%B0%D1%87%D0%BA%D0%B8-windows-10-thumbnail.png" alt="" />
        </NavLink>
        <section className='navbar-profile-info'>
          <h6>{user}</h6>
          <p>Administradora</p>
        </section>
      </section> 
    </div>
  )
}

export default Navbar