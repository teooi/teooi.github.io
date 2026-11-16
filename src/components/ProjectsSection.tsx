/* eslint-disable @next/next/no-img-element */
import { projects } from "@/data/projects";
import ProjectCard from "./ProjectCard";

export default function ProjectsSection() {
  return (
    <section className="projects">
      <h2 className="projects-title">
        <img src="/images/projects.png" alt="" className="title-icon" />
        Projects
      </h2>
      {projects.map((project) => (
        <ProjectCard key={project.title} {...project} />
      ))}
    </section>
  );
}
