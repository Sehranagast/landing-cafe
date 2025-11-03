import './Menu.css'

const items = [
  { id: 'espresso', name: 'Espresso', price: 1800, img: '/menu-espresso.webp', desc: '18 g | 28 ml | 30 s' },
  { id: 'latte', name: 'Latte', price: 2400, img: '/menu-latte.webp', desc: 'Doble espresso + leche vaporizada' },
  { id: 'cookie', name: 'Cookie de manteca', price: 1500, img: '/menu-cookie.webp', desc: 'Hecha en casa, chips de chocolate' },
]

export default function Menu() {
    return (
        <section id="menu" className='section'>
            <div className='container'>
                <h2>Menú</h2>
                <p className='menu__lead'>Clásicos bien ejecutados y pastelería simple</p>
                <div className='menu__grid'>
                    {items.map(it => (
                        <article key={it.id} className='menu__card card'>
                            <img src={it.img} alt={it.name} />
                            <div className='menu__body'>
                                <div className='menu__title'>{it.name}</div>
                                <div className='menu__desc'>{it.desc}</div>
                                <div className='menu__price'>${it.price.toLocaleString('es-AR')}</div>
                            </div>
                        </article>
                    ))}
                </div>
            </div>
        </section>
    )
}