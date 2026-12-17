import { Component } from '@angular/core';

@Component({
  selector: 'app-official-resume',
  template: `
    <section class="official-resume">
      <header>
        <p>Concepteur développeur web et web mobile</p>
        <h2>Darré Maxime</h2>
        <blockquote>“Résolvez un problème, et vous en éviterez cent autres.” — Confucius</blockquote>
      </header>
      <div class="resume-columns">
        <aside>
          <h3>Contact</h3>
          <p>0610564484<br />maxime.darr@gmail.com<br />Muret 31600<br />Permis B · Véhicule personnel</p>
          <h3>Langages connus</h3>
          <div class="technology-list">
            <span>React</span><span>Angular</span><span>Node.js</span>
            <span>TypeScript</span><span>Python</span><span>MySQL</span>
            <span>Git</span><span>GitHub</span><span>AWS</span>
          </div>
        </aside>
        <div class="resume-main">
          <article>
            <h3>Compétences professionnelles</h3>
            <p><strong>Front end et sécurité informatique</strong></p>
            <ul>
              <li>Maquetter une application</li>
              <li>Créer des interfaces web statiques et adaptables</li>
              <li>Développer une application web dynamique</li>
            </ul>
            <p><strong>Back end et sécurité informatique</strong></p>
            <ul>
              <li>Créer une base de données</li>
              <li>Développer les composants d’accès aux données</li>
            </ul>
          </article>
          <article>
            <h3>Expériences professionnelles</h3>
            <p><strong>Concepteur développeur d’applications · 2023–2025</strong></p>
            <p>Entreprise DSI · Toulouse · 1er projet</p>
            <p>ReactJS, Node.js, AWS · Agile / JIRA</p>
            <p><strong>Concepteur développeur d’applications · Depuis 2025</strong></p>
            <p>Entreprise DSI · Toulouse · 2e projet</p>
            <p>Angular, Python, Node.js, AWS · Relation client / run</p>
          </article>
          <article>
            <h3>Formations validées</h3>
            <p><strong>SAP ABAP · Aelion · 2023</strong></p>
            <p><strong>Concepteur développeur d’applications · LDNR · 2022</strong></p>
            <p><strong>Développeur web et web mobile · Adrar · 2020</strong></p>
          </article>
          <footer>
            <div>
              <h3>Atouts</h3>
              <p>Adaptabilité · Autonome · Créatif · À l’écoute</p>
            </div>
            <div>
              <h3>Divers</h3>
              <p>Chine · Natation · Sculpture sur bois · Écriture</p>
            </div>
          </footer>
        </div>
      </div>
      <a class="original-link" href="/Concepteur%20Darré%20maxime%202026%20nouvelle%20phrase.png" target="_blank" rel="noreferrer">
        View the original PDF layout
      </a>
    </section>
  `,
  styles: `
    .official-resume {
      min-height: 100svh;
      background: white;
    }
    header {
      min-height: 17vh;
      display: grid;
      place-content: center;
      text-align: center;
      padding: 1.5rem;
      color: white;
      background: #956bdc;
    }
    header p, header h2, header blockquote { margin: 0; }
    header p { font-size: clamp(1.4rem, 3vw, 2.8rem); text-transform: uppercase; letter-spacing: 0.08em; }
    header h2 { margin: 0.55rem 0; font-size: clamp(1.5rem, 3vw, 2.5rem); letter-spacing: 0.25em; }
    header blockquote { color: #14244a; font-size: clamp(0.75rem, 1.5vw, 1.15rem); }
    .resume-columns { min-height: 83vh; display: grid; grid-template-columns: 30% 70%; }
    aside {
      padding: 2.5rem clamp(1.25rem, 3vw, 3rem);
      color: white;
      background: #14244a;
    }
    aside h3 {
      margin: 0 0 1.25rem;
      color: #8c5cf5;
      letter-spacing: 0.18em;
      text-transform: uppercase;
    }
    aside h3:not(:first-child) { margin-top: 2.5rem; }
    aside p { line-height: 1.7; }
    .technology-list { display: grid; gap: 1.15rem; }
    .technology-list span { font-size: 1.1rem; }
    .resume-main { display: grid; grid-template-rows: auto auto auto auto; padding: 2.25rem clamp(1.5rem, 4vw, 4rem); }
    .resume-main article { border-bottom: 4px solid #956bdc; padding: 0 0 1.25rem; margin-bottom: 1.25rem; }
    .resume-main h3 { margin: 0 0 1rem; color: #14244a; letter-spacing: 0.12em; text-transform: uppercase; }
    .resume-main p { margin: 0.35rem 0; }
    .resume-main ul { margin: 0.35rem 0 0.8rem; }
    footer { display: grid; grid-template-columns: 1fr 1fr; gap: 2rem; }
    .original-link {
      position: absolute;
      right: 1.5rem;
      bottom: 1.5rem;
      padding: 0.65rem 0.85rem;
      border-radius: 999px;
      background: white;
      color: #14244a;
      font-size: 0.75rem;
      font-weight: 700;
      box-shadow: 0 8px 30px rgb(20 36 74 / 18%);
      text-decoration: none;
    }
    @media (max-width: 800px) {
      .resume-columns { grid-template-columns: 1fr; }
      .resume-main { padding: 1.5rem 1.25rem 5rem; }
      aside { padding: 1.5rem 1.25rem; }
      .technology-list { grid-template-columns: repeat(3, 1fr); }
      footer { grid-template-columns: 1fr; }
    }
  `
})
export class OfficialResumeComponent {}
