import './Testimonials.css'

const testimonios = [
    { q: 'El mejor espresso del barrio, sin vueltas.', a: 'Cliente verificado' },
    { q: 'Latte cremoso y pastelería fresca. Volvería.', a: 'Visitante' },
    { q: 'Atención cálida, ambiente para quedarse.', a: 'Vecina' },
]

export default function Testimonials() {
    return (
        <section id="testimonios" className='section texture-bg'>
            <div className='container testimonials__wrap'>
                <h2>Qué dicen</h2>
                <div className='testimonials__grid'>
                    {testimonios.map((t, i) => (
                        <blockquote key={i} className='card testimonials__item'>
                            <p>"{t.q}</p>
                            <cite>— {t.a}</cite>
                        </blockquote>
                    ))}
                </div>
            </div>
        </section>
    )
}