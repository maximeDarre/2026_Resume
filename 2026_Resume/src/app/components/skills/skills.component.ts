import { Component } from '@angular/core';

@Component({
  selector: 'app-skills',
  template: `
    <section class="resume-section">
      <p class="section-kicker">01 · Capabilities</p>
      <h2 class="section-title">Professional skills</h2>
      <div class="card-grid">
        <article class="content-card">
          <p class="section-kicker">Front end</p>
          <h3>Secure, responsive interfaces</h3>
          <ul>
            <li>Design application mockups</li>
            <li>Build static and responsive web interfaces</li>
            <li>Develop dynamic web applications</li>
            <li>Build CMS and e-commerce interfaces</li>
          </ul>
        </article>
        <article class="content-card">
          <p class="section-kicker">Back end</p>
          <h3>Reliable data components</h3>
          <ul>
            <li>Create databases</li>
            <li>Develop database access components</li>
            <li>Implement CMS and e-commerce components</li>
            <li>Follow information security recommendations</li>
          </ul>
        </article>
      </div>
    </section>
  `
})
export class SkillsComponent {}
