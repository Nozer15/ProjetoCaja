import Botao from '../Botao/Botao'
import './Gender.css'

const Gender = () => {
    return (
        <section className='gender'>
            <div className="gender-mulher">
                <h2>Para mulheres</h2>
                <p>Transforme sua vida e conquiste a forma física que você sempre desejou. Supere as barreiras e desafios que surgem ao longo do caminho em direção à saúde e bem-estar.</p>
                <Botao texto="Agende sua matrícula"/>
            </div>
            <div className="gender-homem">
                <h2>Para homens</h2>
                <p>Transforme sua vida e conquiste a forma física que você sempre desejou. Supere as barreiras e desafios que surgem ao longo do caminho em direção à saúde e bem-estar.</p>
                <Botao className="botao" texto="Agende sua matrícula"/>
            </div>
        </section>
    )
}


export default Gender