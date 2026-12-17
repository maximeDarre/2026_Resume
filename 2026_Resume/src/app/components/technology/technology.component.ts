import { Component } from '@angular/core';

@Component({
  selector: 'app-technology',
  template: `
    <section class="resume-section">
      <p class="section-kicker">04 · Toolbox</p>
      <h2 class="section-title">Languages and technologies</h2>
      <div class="card-grid">
        <article class="content-card">
          <p class="section-kicker">Front end</p>
          <h3>React · Angular · TypeScript</h3>
        </article>
        <article class="content-card">
          <p class="section-kicker">Back end</p>
          <h3>Node.js · Python</h3>
        </article>
        <article class="content-card">
          <p class="section-kicker">Database</p>
          <h3>MySQL</h3>
        </article>
        <article class="content-card">
          <p class="section-kicker">DevOps</p>
          <h3>AWS · Git · GitHub</h3>
        </article>
      </div>
    </section>
  `
})
export class TechnologyComponent {}
