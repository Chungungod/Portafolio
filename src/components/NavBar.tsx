const sections = [
  { id: "home", label: "//Inicio." },
  { id: "expertise", label: "//Expertise." },
  { id: "work", label: "//Habilidades." },
  { id: "experience", label: "//Experiencia." },
  { id: "contact", label: "//Contacto." },
];

export default function Navbar() {
  return (
    <nav className="navbar">
      <div className="navbar-inner">
        {sections.map((s) => (
          <a key={s.id} href={`#${s.id}`} className="nav-link">
            {s.label}
          </a>
        ))}
      </div>
    </nav>
  );
}
