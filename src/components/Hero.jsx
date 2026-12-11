import React from 'react'

export default function Hero(){
  return (
    <section className="hero" id="home" aria-label="Hero">
      <div className="left">
        <div className="portrait-wrap">
          <img src="/images/profile.png" alt="Anuj editing a video in his studio" className="portrait"/>
        </div>
      </div>
      <div className="right">
        <div className="hero-label">VIDEO EDITOR & VISUAL STORYTELLER</div>
        <h1>Anuj <span className="accent">Malviya</span></h1>
        <p>I turn raw footage into cinematic visual stories that capture attention and create impact.</p>
        <div className="hero-tools" aria-label="Creative software">
          <span className="tool-badge premiere" title="Adobe Premiere Pro">Pr</span>
          <span className="tool-badge after-effects" title="Adobe After Effects">Ae</span>
          <span className="tool-badge resolve" role="img" aria-label="DaVinci Resolve" title="DaVinci Resolve">
            <img src="/images/davinci-resolve.png" alt="" />
          </span>
          <span className="tool-badge photoshop" title="Adobe Photoshop">Ps</span>
          <span className="tool-badge illustrator" title="Adobe Illustrator">Ai</span>
        </div>
        <div className="hero-actions">
          <a className="cta cta-primary" href="#projects">View My Work <span aria-hidden="true">▶</span></a>
          <a className="cta cta-secondary" href="#contact">Get in Touch <span aria-hidden="true">↗</span></a>
        </div>
      </div>
    </section>
  )
}
