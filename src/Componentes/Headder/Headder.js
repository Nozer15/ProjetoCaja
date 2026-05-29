
import logo from "../Images/logo.png" 
import Botao from "../Botao/Botao"
import './Headder.css'

const Headder = () => {
    return (
        <header>
            <img src={logo} alt="Logo da empresa" />
            <div>
                <a href="home">Inicio</a>
                <a href="about">Sobre</a>
                <a href="price">Preços</a>
                <a href="galery">Galeria</a>
                <a href="contact">Contato</a>
            </div>
            <Botao texto="Entre em contato" />
        </header>
    )
}

export default Headder