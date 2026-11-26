"use client";
import { useState } from "react";
import { projects } from "@/data/profile";

function ProjectPreview({ kind }: { kind: string }) {
  if (kind === "medibook") return <div className="project-art appointment-art" aria-hidden="true">
    <div className="demo-window"><div className="demo-bar"><span className="demo-logo">m<span>+</span></span><span>medibook / appointments</span><div className="window-dots"><i/><i/><i/></div></div>
      <div className="demo-app"><div className="demo-sidebar"><b>Overview</b><span className="selected">Appointments</span><span>Patients</span><span>Doctors</span><div className="sidebar-mark">Care, organized.</div></div>
        <div className="demo-content"><div className="demo-heading"><div><small>YOUR WORKSPACE</small><h4>Good care starts here.</h4></div><span className="mini-add">+ Appointment</span></div>
          <div className="demo-metrics"><div><small>Appointments</small><strong>12</strong></div><div><small>Confirmed</small><strong>08</strong></div><div><small>Doctors</small><strong>04</strong></div></div>
          <div className="demo-list-title">Today’s appointments <span>View all</span></div>
          {[ ["09:00", "General consultation", "Confirmed"], ["10:30", "Follow-up visit", "Scheduled"], ["14:00", "Routine examination", "Confirmed"] ].map(row => <div className="demo-row" key={row[0]}><b>{row[0]}</b><span>{row[1]}</span><em>{row[2]}</em></div>)}
        </div></div></div><span className="art-caption">ILLUSTRATIVE INTERFACE PREVIEW</span>
  </div>;
  return <div className="project-art queue-art" aria-hidden="true"><div className="queue-window"><div className="queue-top"><span className="queue-symbol">q.</span><span>CUSTOMER DISPLAY</span><span>LIVE QUEUE</span></div><div className="queue-display"><div className="queue-serving"><small>NOW SERVING</small><strong>A-024</strong><span>Please proceed to <b>Counter 02</b></span></div><div className="queue-counters"><div><small>COUNTER 01</small><b>A-022</b></div><div className="current"><small>COUNTER 02</small><b>A-024</b></div><div><small>COUNTER 03</small><b>A-023</b></div></div></div><div className="queue-bottom"><span>One queue. Every counter in sync.</span><span>Powered by SignalR</span></div></div><span className="art-caption">ILLUSTRATIVE CUSTOMER DISPLAY</span></div>;
}

export function Projects() {
  const [filter, setFilter] = useState("all");
  const visible = projects.filter(project => filter === "all" || project.status === filter);
  return <><div className="project-filters" role="group" aria-label="Filter projects">{[["all", "All projects"], ["live", "Live demo"], ["development", "In development"]].map(([value, label]) => <button key={value} aria-pressed={filter === value} onClick={() => setFilter(value)}>{label}</button>)}</div>
    <div className="projects" aria-live="polite">{visible.map(project => <article className="project-card" key={project.id}>
      <ProjectPreview kind={project.id}/><div className="project-info"><div className="project-meta"><span>{project.category}</span><span className={`status ${project.status}`}>{project.status === "live" ? "Live demo" : "Local project"}</span></div>
      <h3>{project.name}</h3><p className="project-description">{project.description}</p><p className="project-details">{project.details}</p><ul className="tags" aria-label="Technologies">{project.tags.map(tag => <li key={tag}>{tag}</li>)}</ul>
      {project.url ? <a className="project-link" href={project.url} target="_blank" rel="noreferrer">Explore the live app <span className="new-tab-label">opens in a new tab</span></a> : <p className="project-note">Public demo coming after deployment.</p>}
      {project.status === "live" && <p className="hosting-note">Free hosting may take a moment to wake up. Admin access is protected.</p>}
    </div></article>)}</div></>;
}
