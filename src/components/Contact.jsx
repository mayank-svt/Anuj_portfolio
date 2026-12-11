import React from 'react'

export default function Contact(){
  return (
    <section className="section" id="contact">
      <h2>LET'S CREATE SOMETHING AMAZING.</h2>
      <div className="sub">Have a project in mind? Let's bring your vision to life.</div>

      <div style={{display:'flex',gap:32,flexWrap:'wrap'}}>
        <div className="contact-cta">
          <div style={{color:'var(--muted)'}}>Email</div>
          <a href="mailto:anujmalviya54321@gmail.com" style={{color:'var(--neon)'}}>anujmalviya54321@gmail.com</a>

          <div style={{marginTop:12,color:'var(--muted)'}}>Socials</div>
          <div style={{display:'flex',gap:12}}>
            <a href="https://www.instagram.com/bhai_mainanuj?igsi=MWJqNTNhemp2NGNhMg==">Instagram</a>
            <a href="#">YouTube</a>
            <a href="#">LinkedIn</a>
            <a href="https://wa.me/918815062636?text=hey%20anuj!%20i%20like%20your%20portfolio%20and%20wanna%20work%20with%20you">Whatsapp</a>
          </div>
        </div>

        <form className="contact-form" onSubmit={(e)=>{e.preventDefault(); alert('This is a demo form. Connect a service like Formspree or use mailto in production.')}} aria-label="Contact form">
          <input className="input" placeholder="Name" aria-label="Name" />
          <input className="input" placeholder="Email" aria-label="Email" />
          <input className="input" placeholder="Project Type" aria-label="Project Type" />
          <textarea className="input" placeholder="Message" rows={5} aria-label="Message"></textarea>
          <button className="btn-primary" style={{gridColumn:'1/-1'}}>SEND MESSAGE</button>
        </form>
      </div>

    </section>
  )
}
