import './Profile.css'

const Profile = () => {
    return (
        <div className='profile-body'>
            <section className='profile-header'>
                <section className='pr-header-picture'><img src="../public/iniciosesion.png" alt="" className='pr-picture' /></section>
                <form className='pr-header-info'>
                    <label for="exampleFormControlInput" className="form-label mb-2">APELLIDO</label>
                    <input type="email" className="form-control" id="exampleFormControlInput" placeholder="name@example.com"></input>


                    <label for="exampleFormControlInput" className="form-label mb-2">NOMBRE</label>
                    <input type="email" className="form-control" id="exampleFormControlInput" placeholder="name@example.com"></input>

                    <label for="exampleFormControlInput" className="form-label mb-2">EDAD</label>
                    <input type="email" className="form-control" id="exampleFormControlInput" placeholder="name@example.com"></input>

                    <label for="exampleFormControlInput" className="form-label mb-2">DNI</label>
                    <input type="email" className="form-control" id="exampleFormControlInput" placeholder="name@example.com"></input>

                    <label for="exampleFormControlInput" className="form-label mb-2">FOTO</label>
                    <div className="input-group">
                        <input type="file" className="form-control" id="inputGroupFile04" aria-describedby="inputGroupFileAddon04" aria-label="Upload"></input>
                    </div>
                </form>
            </section>
            <section className='profile-btns'>
                <button className='profile-cancelar'>CANCELAR</button>
                <button className='profile-confirmar'>CONFIRMAR</button>
            </section>
        </div>
    )
}

export default Profile