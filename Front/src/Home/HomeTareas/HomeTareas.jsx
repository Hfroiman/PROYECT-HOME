import './HomeTareas.css'

const HomeTareas = () => {
  return (
    <div className='HomeTareas'>
        <section className='home-tareas-totales' id='home-tareas'>
        <section className='home-img'>
          <img className='home-img-logo' src="https://w7.pngwing.com/pngs/648/943/png-transparent-instagram-logo-logo-instagram-computer-icons-camera-instagram-logo-text-trademark-magenta-thumbnail.png" alt="" />
        </section>
        <section className='home-info'>
          <h5>Tareas totales</h5>
          <h3>24</h3>
          <p>Esta semana</p>
        </section>
      </section>

      <section className='home-tareas-completadas' id='home-tareas'>
        <section className='home-img'>
          <img className='home-img-logo' src="https://w7.pngwing.com/pngs/648/943/png-transparent-instagram-logo-logo-instagram-computer-icons-camera-instagram-logo-text-trademark-magenta-thumbnail.png" alt="" />
        </section>
        <section className='home-info'>
          <h5>Completadas</h5>
          <h3>24</h3>
          <p>67% completado</p>
        </section>
      </section>

      <section className='home-tareas-pendientes' id='home-tareas'>
        <section className='home-img'>
          <img className='home-img-logo' src="https://w7.pngwing.com/pngs/648/943/png-transparent-instagram-logo-logo-instagram-computer-icons-camera-instagram-logo-text-trademark-magenta-thumbnail.png" alt="" />
        </section>
        <section className='home-info'>
          <h5>Pendientes</h5>
          <h3>24</h3>
          <p>3% restante</p>
        </section>
      </section>

      <section className='home-tareas-racha' id='home-tareas'>
        <section className='home-img'>
          <img className='home-img-logo' src="https://w7.pngwing.com/pngs/648/943/png-transparent-instagram-logo-logo-instagram-computer-icons-camera-instagram-logo-text-trademark-magenta-thumbnail.png" alt="" />
        </section>
        <section className='home-info'>
          <h5>Racha familiar</h5>
          <h3>24</h3>
          <p>sigue asi</p>
        </section>
      </section>
    </div>
  )
}

export default HomeTareas