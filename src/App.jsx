import React from "react";
import "./App.css";

function App() {
  // --- Rutas y enlaces ---
  const perfil = "/assets/perfil.png"; // asegúrate de que esté en /public/assets/perfil.png
  const image1 = "https://erca.edu.pe/wp-content/uploads/2022/10/LENGUAJE-DE-PROGRAMACION-R-.jpg";
  const image2 = "https://cdn1.gnarususercontent.com.br/6/480115/c15b7cc8-b2a3-4b0c-b062-08888d70ca94.png";
  const image3 = "https://cdn1.gnarususercontent.com.br/6/480115/32e5fb88-29e2-44e9-8638-242e462f1948.png";
  const videoSrc = "https://www.youtube.com/embed/QzlsfE9RFnE?si=8CoVuXEYM4AmR_IN";
  const facebookUrl = "https://www.facebook.com/jesus.mh.172105";
  const instagramUrl = "https://www.instagram.com/jesus.morales_19";
  const email = "jesuhernan232@gmail.com";
  // --------------------------------------------

  return (
    <div className="container">
      <header className="header">
        <div className="perfil">
          <img src={perfil} alt="Foto de perfil" className="foto" />
          <div>
            <h1>Jesús Hernández</h1>
            <p>Desarrollador Full Stack · React / Node.js</p>
            <p>Durango, México</p>
          </div>
        </div>

        <nav className="links">
          <a href={facebookUrl} target="_blank" rel="noreferrer">
            Facebook
          </a>
          <a href={instagramUrl} target="_blank" rel="noreferrer">
            Instagram
          </a>
          <a href={`mailto:${email}`}>Correo</a>
        </nav>
      </header>

      <main className="contenido">
        <section className="izquierda">
          <h2>Sobre mí</h2>
          <p>
            Soy un desarrollador apasionado por la tecnología, con experiencia en React, Node.js y
            bases de datos. Me gusta aprender cosas nuevas, trabajar en equipo y crear interfaces
            funcionales y atractivas.
          </p>

          <h3>Experiencia</h3>
          <ul>
            <li>Desarrollo de aplicaciones con React y consumo de APIs REST.</li>
            <li>Backend con Node.js y Express.</li>
            <li>Integración con bases de datos SQL y NoSQL.</li>
          </ul>

          <h3>Video corto</h3>
          <div className="video-container">
            <iframe
              width="100%"
              height="315"
              src={videoSrc}
              title="Video de YouTube"
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            ></iframe>
          </div>
        </section>

        <aside className="derecha">
          <h3>Galería</h3>
          <div className="galeria">
            <img src={image2} alt="Imagen 2" />
            <img src={image3} alt="Imagen 3" />
            <img src={image1} alt="Imagen 1" />
          </div>

          <h3>Educación</h3>
          <p>
            Ingeniero en desarrollo y gestión de software — Universidad Tecnológica de Durango (2022 - 2026)
          </p>

          <h3>Habilidades</h3>
          <ul>
            <li>React, Hooks, Context API</li>
            <li>Node.js, Express, REST APIs</li>
            <li>PostgreSQL, MongoDB</li>
            <li>Git, Docker, pruebas unitarias</li>
          </ul>
        </aside>
      </main>

      <footer className="footer">
        © {new Date().getFullYear()} — Curriculum creado con React y CSS
      </footer>
    </div>
  );
}

export default App;
