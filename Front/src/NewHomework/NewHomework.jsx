import './NewHomework.css'
import { useState } from 'react';


const NewHomework = () => {
    const [fecha, setFecha] = useState("");
    return (
        <div className='newhomework-Body'>
            <section className='newhomework-date'>
                <label className='newhomework-label' htmlFor="fecha">Seleccionar fecha de la nueva tarea </label>
                <input type="date" id="fecha" value={fecha} onChange={(e) => setFecha(e.target.value)} />
            </section>
            <section className='newhomework-homework'>
                <div class="form-field">
                    <select class="form-control" id="exampleFormControlSelect2">
                        <option>Seleccionar tarea</option>
                        <option value="1">One</option>
                        <option value="2">Two</option>
                        <option value="3">Three</option>
                    </select>
                </div>
                <div >
                    <label className='newhomework-label' htmlFor="">Puntos</label>
                    <input type="text" />
                </div>
            </section>
            <section className='newhomework-user'>
                <div class="form-field">
                    <select class="form-control" id="exampleFormControlSelect3">
                        <option>Seleccionar Usuario</option>
                        <option value="1">One</option>
                        <option value="2">Two</option>
                        <option value="3">Three</option>
                    </select>
                </div>
                <div>
                    <label className='newhomework-label' htmlFor="">Apellido</label>
                    <input type="text" />
                </div>
                <div>
                    <label className='newhomework-label' htmlFor="">DNI</label>
                    <input type="text" />
                </div>
                <div>
                    <img className='newhomework-img' src='../public/iniciosesion.png'></img>
                </div>
            </section>
            <section className='newhomework-btenera'>
                <button>Confirmar</button>
                <button>Cancelar</button>
            </section>
        </div>
    )
}

export default NewHomework