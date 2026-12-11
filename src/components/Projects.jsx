import React, { useEffect, useState } from 'react'
import projectsData from '../data/projects'
import ProjectCard from './ProjectCard'

const categories = ['All','Cinematic','Social Media','Commercial','Travel','Photography','Motion Graphics']

export default function Projects(){
  const [filter, setFilter] = useState('All')
  const [projects, setProjects] = useState(projectsData)
  const [modal, setModal] = useState(null)

  useEffect(()=>{
    if(filter === 'All') setProjects(projectsData)
    else setProjects(projectsData.filter(p=>p.category === filter))
  },[filter])

  useEffect(()=>{
    function onKey(e){ if(e.key === 'Escape') setModal(null) }
    window.addEventListener('keydown', onKey)
    return ()=>window.removeEventListener('keydown', onKey)
  },[])

  function openProject(p){ setModal(p) }
  function close(){ setModal(null) }

  return (
    <section className="section" id="projects" aria-labelledby="projects-heading">
      <h2 id="projects-heading">MY WORK</h2>
      <div className="sub">Featured Projects</div>

      <div className="filters" role="tablist" aria-label="Project categories">
        {categories.map(c=> (
          <button key={c} className={`filter-btn ${filter===c? 'active':''}`} onClick={()=>setFilter(c)}>{c}</button>
        ))}
      </div>

      <div className="projects-grid" aria-live="polite">
        {projects.length ? projects.map(p=> (
          <ProjectCard key={p.id} project={p} onOpen={openProject} />
        )) : (
          <div style={{color:'var(--muted)'}}>No projects in this category yet.</div>
        )}
      </div>

      {modal && (
        <div className="modal-overlay" onClick={(e)=>{ if(e.target.classList.contains('modal-overlay')) close() }}>
          <div className="modal-content" role="dialog" aria-modal="true" aria-label={modal.title}>
            <button className="modal-close" onClick={close} aria-label="Close">Close</button>
            {modal.type === 'video' ? (
              <video className="modal-video" src={modal.src} controls autoPlay muted={false} playsInline preload="metadata"/>
            ) : (
              <img className="modal-image" src={modal.src} alt={modal.title}/>
            )}
          </div>
        </div>
      )}
    </section>
  )
}
