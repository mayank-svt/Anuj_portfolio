import React from 'react'

const skills = [
  {id:'s1',title:'Video Editing',desc:'Long-form storytelling, pacing and rhythm.'},
  {id:'s2',title:'Color Grading',desc:'Cinematic color pipelines, LUTs and graded deliverables.'},
  {id:'s3',title:'Motion Graphics',desc:'Title sequences and animated graphics.'},
  {id:'s4',title:'Visual Effects',desc:'Compositing basics, cleanup and enhancement.'},
  {id:'s5',title:'Sound Design',desc:'Dialogue cleanup, soundbeds and mixing.'},
  {id:'s6',title:'Cinematic Editing',desc:'Dramatic structure and emotional edits.'},
  {id:'s7',title:'Reels & Shorts',desc:'Optimized cuts for social platforms.'},
  {id:'s8',title:'Visual Storytelling',desc:'Concept to edit — narrative focus.'}
]

export default function Skills(){
  return (
    <section className="section" id="skills">
      <h2>WHAT I DO</h2>
      <div className="sub">My Skills</div>

      <div className="grid-cards">
        {skills.map((s,i)=> (
          <div key={s.id} className="card-min" aria-labelledby={`${s.id}-title`}>
            <div style={{fontWeight:800,fontSize:20,color:'var(--neon)'}}>{String(i+1).padStart(2,'0')}</div>
            <div id={`${s.id}-title`} style={{fontWeight:700,marginTop:8}}>{s.title}</div>
            <div style={{color:'var(--muted)',marginTop:8,fontSize:14}}>{s.desc}</div>
          </div>
        ))}
      </div>
    </section>
  )
}
