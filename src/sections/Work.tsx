const skills = [
  "React",
  "TypeScript",
  "JavaScript",
  "HTML5",
  "CSS3",
  "Tailwind CSS",
  "Node.js",
  "Express",
  "Git & GitHub",
  "Figma",
];

export default function Work() {
  return (
    <section id="work" className="section">
      <h3 className="section-title">Habilidades</h3>

      <div className="skills-grid">
        {skills.map((skill) => (
          <article key={skill} className="skill-item">
            <span>{skill}</span>
          </article>
        ))}
      </div>
    </section>
  );
}
