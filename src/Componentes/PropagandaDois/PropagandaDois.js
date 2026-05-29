import Botao from '../Botao/Botao'
import './PropagandaDois.css'
import atletaImg from '../Images/offerBg.png'

const PropagandaDois = () => {
    return (
        <section className='propaganda-dois' style={{ backgroundImage: `url(${atletaImg})` }}>
            <div className='propaganda-dois__conteudo'>
                <h3>PLANOS PROMOCIONAIS
                    PARA TREINAR COM</h3>
                <h2>mais economia </h2>
                <p>Consulte os valores atualizados,as opcoes por forma de pagamento e agende sua visita.</p>
                <Botao texto="Agende sua matrícula" />
            </div>
        </section>
    )
}

export default PropagandaDois