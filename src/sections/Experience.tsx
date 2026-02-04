import { useState } from "react";

const experience = [
  {
    role: "Front-End Developer",
    company: "Empresa X",
    period: "2023 – Presente",
    location: "Chile",
    description:
      "Desarrollo de interfaces modernas con React y TypeScript, enfocadas en rendimiento, accesibilidad y escalabilidad.",
    tech: ["React", "TypeScript", "CSS", "UX"],
  },
  {
    role: "Analista / Desarrollador",
    company: "Empresa Y",
    period: "2021 – 2023",
    location: "Chile",
    description:
      "Soporte, automatización de procesos y desarrollo de soluciones internas para sistemas legados.",
    tech: ["JavaScript", "SQL", "SAP", "Soporte TI"],
  },
];

export default function Experience() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="experience" className="section experience">
      <h2 className="section-title">Experiencia Profesional</h2>

      <div className="experience-list">
        {experience.map((item, i) => (
          <div key={i} className="experience-item">
            <button
              className="experience-header"
              onClick={() => setOpenIndex(openIndex === i ? null : i)}
            >
              <span>
                {item.role} @ {item.company}
              </span>
              <span className="experience-period">{item.period}</span>
            </button>

            {openIndex === i && (
              <div className="experience-content">
                <p className="experience-location">{item.location}</p>
                <p className="experience-description">{item.description}</p>

                <div className="experience-tech">
                  {item.tech.map((t) => (
                    <span key={t} className="tech-pill">
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}
