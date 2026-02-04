export default function Expertise() {
  return (
    <section id="expertise" className="section expertise">
      <h2 className="section-title">Expertise</h2>

      <div className="expertise-wrapper">
        {/* background decorativo */}
        <div className="expertise-bg" />

        <div className="expertise-grid">
          <div className="expertise-card">
            <h3>Front-End</h3>
            <p>
              Desarrollo interfaces modernas, responsivas y accesibles
              usando React, TypeScript y CSS moderno.
            </p>
          </div>

          <div className="expertise-card">
            <h3>Full-Stack</h3>
            <p>
              Integración de APIs, manejo de estados, autenticación y
              arquitectura escalable.
            </p>
          </div>

          <div className="expertise-card">
            <h3>UX / UI</h3>
            <p>
              Diseño enfocado en claridad, jerarquía visual y experiencia
              de usuario fluida.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
