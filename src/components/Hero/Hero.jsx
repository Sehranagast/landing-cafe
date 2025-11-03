import './Hero.css'
import { trackEvent } from '../../lib/analytics'

export default function Hero() {
    const onCta = () => {
        trackEvent('cta_click', { section: 'hero' })
        document.querySelector('#contacto')?.scrollIntoView({ behavior: 'smooth' })
    }

    return (
        <section className='hero'>
            <div className='container hero__grid'>
                <div className='hero__copy card'>
                    <h1>El arte del café bien hecho</h1>
                    <p>
                        Espresso, lattes y pasteleria artesanal. Ingredientes nobles, tueste cuidado y tiemp para disfrutar
                    </p>
                    <div className='hero__actiones'>
                        <button className='btn' onClick={onCta}>Hacer pedido</button>
                        <a href='#menu' className='hero__ghost'>Ver menú</a>
                    </div>
                </div>
                <div className='hero__image'>
                    <img src="/hero-cup.webp" alt="Taza con latte art sobre mesa de madera" />
                </div>
            </div>
        </section>
    )
}