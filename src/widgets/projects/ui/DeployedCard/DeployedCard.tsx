import { useState } from "react";
import cn from "classnames";
import { Check, ExternalLink, Github, Send } from "lucide-react";
import Button from "@/shared/ui/Button";
import type { DeployedProject } from "@/shared/config/types";
import "./DeployedCard.scss";

type DeployedCardProps = {
  project: DeployedProject;
  reverse?: boolean;
};

const DeployedCard = ({ project, reverse }: DeployedCardProps) => {
  const [failed, setFailed] = useState(false);

  const demoLabel = project.demo.replace(/^https?:\/\//, "");
  const showPlaceholder = !project.preview || failed;

  return (
    <article className={cn("deployed-card", { "deployed-card--reverse": reverse })}>
      <div className="deployed-card__preview">
        <div className="deployed-card__window">
          <div className="deployed-card__bar">
            <span className="deployed-card__dots">
              <span className="deployed-card__dot" />
              <span className="deployed-card__dot" />
              <span className="deployed-card__dot" />
            </span>
            <span className="deployed-card__url">{demoLabel}</span>
          </div>

          <a
            className="deployed-card__shot"
            href={project.demo}
            target="_blank"
            rel="noreferrer"
            aria-label={`Открыть демо — ${project.name}`}
          >
            {showPlaceholder ? (
              <span className="deployed-card__placeholder">
                <span className="deployed-card__placeholder-text">
                  {project.name}
                </span>
              </span>
            ) : (
              <img
                src={project.preview}
                alt={`Превью проекта ${project.name}`}
                loading="lazy"
                decoding="async"
                onError={() => setFailed(true)}
              />
            )}

            <span className="deployed-card__shot-overlay">
              <ExternalLink size={18} />
              Открыть демо
            </span>
          </a>
        </div>
      </div>

      <div className="deployed-card__info">
        <div className="deployed-card__heading">
          <h3 className="deployed-card__name">{project.name}</h3>
          <p className="deployed-card__subtitle">{project.subtitle}</p>
        </div>

        <p className="deployed-card__desc">{project.description}</p>

        {project.telegramBot && project.features && project.features.length > 0 && (
          <div className="deployed-card__telegram">
            <div className="deployed-card__telegram-head">
              <Send size={16} />
              <span className="deployed-card__telegram-title">
                Telegram-интеграция
              </span>
              <a
                className="deployed-card__telegram-link"
                href={project.telegramBot}
                target="_blank"
                rel="noreferrer"
              >
                Открыть бота
              </a>
            </div>

            <ul className="deployed-card__features">
              {project.features.map((feature) => (
                <li key={feature} className="deployed-card__feature">
                  <Check size={15} />
                  {feature}
                </li>
              ))}
            </ul>
          </div>
        )}

        <ul className="deployed-card__stack">
          {project.stack.map((tech) => (
            <li key={tech} className="deployed-card__tech">
              {tech}
            </li>
          ))}
        </ul>

        <div className="deployed-card__actions">
          <Button href={project.demo} target="_blank" rel="noreferrer" variant="primary">
            Live demo
            <ExternalLink size={16} />
          </Button>
          <Button href={project.github} target="_blank" rel="noreferrer" variant="ghost">
            GitHub
            <Github size={16} />
          </Button>
        </div>
      </div>
    </article>
  );
};

export default DeployedCard;
