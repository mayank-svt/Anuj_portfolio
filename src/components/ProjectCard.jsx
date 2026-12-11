import React, { useEffect, useRef, useState } from 'react'

export default function ProjectCard({project,onOpen}){
  const ref = useRef(null)
  const previewRef = useRef(null)
  const [tilt, setTilt] = useState({x:0,y:0})
  const [previewPlaying, setPreviewPlaying] = useState(false)
  const [soundOn, setSoundOn] = useState(false)
  const [fullscreenPlayback, setFullscreenPlayback] = useState(false)

  useEffect(()=>{
    const video = previewRef.current
    if(!video) return
    function resetPlayback(){
      video.pause()
      video.muted = true
      video.loop = true
      video.controls = false
      if(video.readyState > 0) video.currentTime = 0
      setSoundOn(false)
      setFullscreenPlayback(false)
    }
    function handleFullscreenChange(){
      if(document.fullscreenElement !== video) resetPlayback()
    }
    document.addEventListener('fullscreenchange', handleFullscreenChange)
    video.addEventListener('webkitendfullscreen', resetPlayback)
    return ()=>{
      document.removeEventListener('fullscreenchange', handleFullscreenChange)
      video.removeEventListener('webkitendfullscreen', resetPlayback)
    }
  },[])

  function handleMove(e){
    if(('ontouchstart' in window)) return
    const rect = ref.current.getBoundingClientRect()
    const x = (e.clientX - rect.left) / rect.width
    const y = (e.clientY - rect.top) / rect.height
    const rx = (y - 0.5) * 6
    const ry = (x - 0.5) * -8
    setTilt({x:rx,y:ry})
  }
  function handleLeave(){ setTilt({x:0,y:0}); stopPreview() }

  async function startPreview(){
    if(project.type !== 'video' || !window.matchMedia('(hover: hover)').matches) return
    const video = previewRef.current
    if(!video) return
    video.muted = true
    try {
      await video.play()
    } catch(error) {
      if(error.name !== 'AbortError') console.error(`Unable to preview ${project.title}`, error)
    }
  }

  function stopPreview(){
    const video = previewRef.current
    if(!video || document.fullscreenElement === video || video.controls && !video.muted) return
    video.pause()
    if(video.readyState > 0) video.currentTime = 0
  }

  function openProject(){
    if(project.type !== 'video') return onOpen(project)
    const video = previewRef.current
    if(!video?.requestFullscreen) return onOpen(project)

    video.muted = false
    video.loop = false
    video.controls = true
    setSoundOn(true)
    setFullscreenPlayback(true)

    const playPromise = video.play()
    const fullscreenPromise = video.requestFullscreen()
    Promise.all([playPromise, fullscreenPromise]).catch(error=>{
      console.error(`Unable to start fullscreen playback for ${project.title}`, error)
      if(document.fullscreenElement === video){
        document.exitFullscreen().catch(exitError=>console.error('Unable to exit fullscreen playback', exitError))
      }
      video.pause()
      video.muted = true
      video.loop = true
      video.controls = false
      setSoundOn(false)
      setFullscreenPlayback(false)
      onOpen(project)
    })
  }

  function handleKeyDown(e){
    if(e.key === 'Enter' || e.key === ' '){
      e.preventDefault()
      openProject()
    }
  }

  return (
    <article className="project-card" ref={ref} onMouseMove={handleMove} onMouseLeave={handleLeave}
      style={{transform:`perspective(1000px) rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)`}}>

      <div
        className={`card-media${previewPlaying ? ' is-preview-playing' : ''}`}
        onClick={openProject}
        onMouseEnter={startPreview}
        onKeyDown={handleKeyDown}
        role="button"
        tabIndex={0}
        aria-label={`Open ${project.title}`}
      >
        {project.type === 'image' ? (
          <img src={project.src} alt={project.title} loading="lazy"/>
        ) : (
          <>
            <img src={project.thumbnail} alt={project.title} loading="lazy"/>
            <video
              ref={previewRef}
              className="card-preview"
              src={project.src}
              muted={!soundOn}
              controls={fullscreenPlayback}
              loop={!fullscreenPlayback}
              playsInline
              preload="none"
              aria-hidden="true"
              tabIndex={-1}
              onPlaying={()=>setPreviewPlaying(true)}
              onPause={()=>setPreviewPlaying(false)}
            />
            <span className="play-btn" aria-hidden="true">
              <svg width="28" height="28" viewBox="0 0 24 24" fill="none"><path d="M5 3v18l15-9L5 3z" fill="currentColor"/></svg>
            </span>
          </>
        )}
      </div>

      <div className="card-body">
        <div className="card-meta">{project.category.toUpperCase()}</div>
        <div className="card-title">{project.title}</div>
      </div>

    </article>
  )
}
