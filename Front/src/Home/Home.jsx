import './home.css'
import HomeHeader from './HomeHeader/HomeHeader.jsx'
import HomeTareas from './HomeTareas/HomeTareas.jsx'
import HomeTareasRecientes from './HomeTareasRecientes/HomeTareasRecientes.jsx'
import HomeProgreso from './HomeProgreso/HomeProgreso.jsx'
import { useLocation } from "react-router-dom";

const Home = () => {
  const location = useLocation();
  const usuario = location.state?.usuario;

  return (
    <div className='home-content'>
      <HomeHeader/>
      <HomeTareas/>
      <HomeTareasRecientes/>
      <HomeProgreso/>
    </div>
  )
}

export default Home