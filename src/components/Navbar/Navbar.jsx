import './Navbar.css'

export default function Navbar() {
    return (
        <header className='nav'>
            <div className='container nav__row'>
                <nav className='nav__brand'>Café de autor</nav>
                <nav className='nav__links'>
                    <a href='#menu'>Menú</a>
                    <a href='#testimonios'>Opiniones</a>
                    <a href='#contacto' className='btn'>Hacer pedido</a>
                </nav>
            </div>
        </header>
    )
}