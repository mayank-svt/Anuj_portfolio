import React from 'react'

export default function Footer(){
  return (
    <footer className="footer">
      <div>
        <div style={{fontWeight:800}}>Anuj Malviya</div>
        <div style={{color:'var(--muted)'}}>Video Editor & Visual Storyteller</div>
      </div>
      <div style={{textAlign:'right'}}>
        <div style={{marginBottom:8}}>
          <a href="https://www.instagram.com/bhai_mainanuj?igsi=MWJqNTNhemp2NGNhMg==">Instagram</a> &nbsp;|&nbsp; <a href="#">YouTube</a> &nbsp;|&nbsp; <a href="#">LinkedIn</a> &nbsp;|&nbsp; <a href="mailto:your@email.com">Email</a>
        </div>
        <div style={{color:'var(--muted)'}}>© 2026 Anuj Malviya. All rights reserved.</div>
      </div>
    </footer>
  )
}
