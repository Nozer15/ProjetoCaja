import './Serviços.css'
import iconOne from '../Images/iconOne.svg'
import iconTwo from '../Images/iconTwo.svg'
import iconThree from '../Images/iconThree.svg'
import iconFour from '../Images/iconFour.svg'

const Servicos = () => {
    return (
        <section className='servicos'>
            <div className='servicos-header'>
                <h2>Nossos serviços</h2>
                <p>Mantemos nossas máquinas atualizadas e preparadas para atender sua necessidade de musculação.</p>
            </div>
            <div className='servicos-grid'>
                <div className='servico-card'>
                    <img src={iconOne} alt="Levantamento de peso" />
                    <h3>Levantamento de peso</h3>
                    <p>Supere seus limites e defina seu corpo com o levantamento de peso.</p>
                </div>
                <div className='servico-card'>
                    <img src={iconTwo} alt="Aeróbico" />
                    <h3>Aeróbico</h3>
                    <p>Queime calorias e aumente sua energia com exercícios aeróbicos intensos.</p>
                </div>
                <div className='servico-card'>
                    <img src={iconThree} alt="Musculação" />
                    <h3>Musculação</h3>
                    <p>Ganhe massa muscular e transforme sua aparência com a musculação.</p>
                </div>
                <div className='servico-card'>
                    <img src={iconFour} alt="Cardio" />
                    <h3>Cardio</h3>
                    <p>Melhore seu condicionamento físico e fortaleça seu coração com exercícios cardio.</p>
                </div>
            </div>
        </section>
    )
}

export default Servicos