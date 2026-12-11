import React, { useState } from 'react'

export default function Navbar(){
  const [open, setOpen] = useState(false)
  const links = [
    {label:'Projects', to:'#projects'},
    {label:'Skills', to:'#skills'},
    {label:'Tools', to:'#tools'},
    {label:'Contact', to:'#contact'}
  ]

  return (
    <header className="navbar">
      <a className="brand" href="#home" aria-label="Anuj Malviya home">
        <span className="brand-mark" aria-hidden="true">A</span>
        <span>Anuj <strong>Malviya</strong></span>
      </a>
      <nav className="nav-actions" aria-label="Main Navigation">
        <div className="nav-links">
          {links.map(l=> (
            <a key={l.to} href={l.to}>{l.label}</a>
          ))}
        </div>
        <a className="navbar-cta" href="#contact">Let's Work <span aria-hidden="true">→</span></a>
        <button aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open} className="hamburger" onClick={()=>setOpen(v=>!v)}>
          <svg width="28" height="28" viewBox="0 0 24 24" fill="none"><path d="M4 7h16M4 12h16M4 17h16" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round"/></svg>
        </button>
      </nav>

      {open && (
        <div className="mobile-menu">
          {links.map(l=> (
            <a key={l.to} href={l.to} onClick={()=>setOpen(false)}>{l.label}</a>
          ))}
          <a className="mobile-menu-cta" href="#contact" onClick={()=>setOpen(false)}>Let's Work <span aria-hidden="true">→</span></a>
        </div>
      )}
    </header>
  )
}
