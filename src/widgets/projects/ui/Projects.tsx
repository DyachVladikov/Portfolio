import { motion } from "framer-motion";
import { deployedProjects, petProjects, sections } from "@/shared/config/content";
import Section from "@/shared/ui/Section";
import DeployedCard from "./DeployedCard";
import PetCoverflow from "./PetCoverflow";
import "./Projects.scss";

const Projects = () => {
  return (
    <Section
      id="projects"
      type={sections.projects.eyebrow}
      title={sections.projects.title}
      className="projects"
    >
      <div className="projects__group">
        <h3 className="projects__subtitle">{sections.projects.deployedTitle}</h3>

        <div className="projects__deployed">
          {deployedProjects.map((project, index) => (
            <motion.div
              key={project.name}
              className="projects__item"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            >
              <DeployedCard project={project} reverse={index % 2 === 1} />
            </motion.div>
          ))}
        </div>
      </div>

      <div className="projects__group">
        <h3 className="projects__subtitle">{sections.projects.petTitle}</h3>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        >
          <PetCoverflow items={petProjects} />
        </motion.div>
      </div>
    </Section>
  );
};

export default Projects;
