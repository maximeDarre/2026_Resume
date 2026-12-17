import { Component } from '@angular/core';

@Component({
  selector: 'app-experience',
  template: `
    <section class="resume-section">
      <p class="section-kicker">02 · Career</p>
      <h2 class="section-title">Professional experience</h2>
      <div class="card-grid">
        <article class="content-card">
          <p class="section-kicker">2023–2025</p>
          <h3>Application Designer / Developer</h3>
          <p><strong>DSI company · Toulouse · First project</strong></p>
          <ul>
            <li>Built an IaaS reclamation management website</li>
            <li>Developed front-end, back-end and database components</li>
            <li>Worked in an Agile team with JIRA tasks</li>
          </ul>
          <p><strong>ReactJS · Node.js · AWS</strong></p>
        </article>
        <article class="content-card">
          <p class="section-kicker">Since 2025</p>
          <h3>Application Designer / Developer</h3>
          <p><strong>DSI company · Toulouse · Second project</strong></p>
          <ul>
            <li>Contributed to IaaS transfer and data management applications</li>
            <li>Developed front-end and database components</li>
            <li>Worked with clients and application operations</li>
          </ul>
          <p><strong>Angular · Python · Node.js · AWS</strong></p>
        </article>
      </div>
    </section>
  `
})
export class ExperienceComponent {}
