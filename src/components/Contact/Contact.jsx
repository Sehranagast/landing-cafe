import './Contact.css'
import { useState } from 'react'
import { trackEvent } from '../../lib/analytics'

export default function Contact() {
    const [ status, setStatus ] = useState('idle')

    async function onSubmit(e) {
        e.preventDefault()
        const form = e.currentTarget
        const data = Object.fromEntries(new FormData(form))

        trackEvent('lead_submit_attempt', { section: 'contact' })
        setStatus('loading')

        const FORMSPREE_URL = 'https://formspree.io/f/YOUR_FORM_ID'

        try {
            const res = await fetch(FORMSPREE_URL, {
                methid: 'POST',
                headers: { 'Content-Type': 'applications/json' },
                body: JSON.stringify(data),
            })
            if (res.ok) {
                setStatus('success')
                form.reset()
                trackEvent('lead_submit_success', { section: 'contact' })
            } else {
                throw new Error('Network response was not ok')
            }
        } catch (err) {
            console.error(err)
            setStatus('error')
            trackEvent('lead_submit_error', { section: 'contact' })
        }
    }

    return (
        <section id="contacto" className='section'>
            <div className='container contact__grid'>
                <div className='contact__copy'>
                    <h2>Hacé tu pedido</h2>
                    <p className='muted'>Para retirar por el local o programar para más tarde</p>
                    <ul className='contact__bullets'>
                        <li>📦 Retiro en el local</li>
                        <li>🫘 Suscripción de granos (semanal / mensual)</li>
                        <li>🎂 Encargos de pastelería simple</li>
                    </ul>
                </div>
       <form className="card contact__form" onSubmit={onSubmit}>
<label>
Nombre
<input name="name" type="text" placeholder="Tu nombre" required />
</label>
<label>
Email
<input name="email" type="email" placeholder="tu@email.com" required />
</label>
<label>
WhatsApp (opcional)
<input name="whatsapp" type="tel" placeholder="11 1234-5678" />
</label>
<label>
Pedido / consulta
<textarea name="message" rows="4" placeholder="Quiero un latte y una cookie para las 17:30" required></textarea>
</label>
<label>
Tipo de pedido
<select name="type" defaultValue="retira">
<option value="retira">Para retirar</option>
<option value="programado">Programar horario</option>
<option value="suscripcion">Suscripción de granos</option>
</select>
</label>


<button className="btn" disabled={status==='loading'}>
{status==='loading' ? 'Enviando…' : 'Enviar pedido'}
</button>


{status==='success' && <p className="ok">¡Gracias! Te vamos a escribir a la brevedad.</p>}
{status==='error' && <p className="err">Ups, hubo un problema. Probá de nuevo en unos minutos.</p>}


<p className="mini">
¿Sin formulario? Escribinos directo por
{' '}<a href="https://wa.me/5491112345678" target="_blank" rel="noreferrer">WhatsApp</a>.
</p>
</form>
</div>
</section>
 )
}