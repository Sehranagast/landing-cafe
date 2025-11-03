import './Footer.css'

export default function Footer() {
    return (
        <footer className='footer'>
            <div className='container footer__row'>
             <div className='footer__brand'>Café de autor</div>
             <div className='footer__meta'>© {new Date().getFullYear()} - IG - </div>
            </div>
        </footer>
    )
}