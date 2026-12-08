import './NewUser.css'

const NewUser = () => {
  return (
    <div className='newuser-Body'>
            <section className="newuser-form1">
                <div>
                    <input type="text" className="form-control" id="Name" placeholder="Nombre"></input>
                </div>
                <div>
                    <input type="text" className="form-control" id="Secondname" placeholder="Segundo nombre"></input>
                </div>
            </section>

            <section className="newuser-form2">
                <div>
                    <input type="text" className="form-control" id="lastname" placeholder="Apellido"></input>
                </div>
                <div>
                    <input type="text" className="form-control" id="age" placeholder="Edad"></input>
                </div>
            </section>
            <section className="newuser-form3">
                <div>
                    <input type="text" className="form-control" id="dni" placeholder="DNI"></input>
                </div>
                <div className="input-group">
                    <input type="file" className="form-control" id="inputGroupFile04" aria-describedby="inputGroupFileAddon04" aria-label="Upload"></input>
                </div>
            </section>

            <section className="newuser-3">
                <div className="">
                    <input type="text" className="form-control" id="user" placeholder="Usuario"></input>
                </div>
                <div className="">
                    <input type="password" className="form-control" id="password" placeholder="Contraseña"></input>
                </div>
            </section>

            <section className="newuser-btnes">
                <button className="newuser-cancelar">Cancelar</button>
                <button className="newuser-confirmar">Confirmar</button>
            </section>
    </div>
  )
}

export default NewUser