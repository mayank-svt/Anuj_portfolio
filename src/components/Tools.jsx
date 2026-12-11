import React from 'react'

const tools = [
  {id:'t1',name:'Adobe Premiere Pro'},
  {id:'t2',name:'Adobe After Effects'},
  {id:'t3',name:'DaVinci Resolve'},
  {id:'t4',name:'Adobe Photoshop'},
  {id:'t5',name:'Adobe Lightroom'},
  {id:'t6',name:'Blender'},
  {id:'t7',name:'Illustrator'}
]

export default function Tools(){
  return (
    <section className="section" id="tools">
      <h2>SOFTWARE</h2>
      <div className="sub">My Tools</div>
      <div className="grid-cards">
        {tools.map(t=> (
          <div key={t.id} className="card-min" role="img" aria-label={t.name}>
            <div style={{fontSize:22,fontWeight:700}}>{t.name}</div>
            <div style={{color:'var(--muted)',marginTop:8,fontSize:13}}>Professional</div>
          </div>
        ))}
      </div>
    </section>
  )
}
