import { Component } from '@angular/core';

@Component({
  selector: 'app-personal',
  template: `
    <section class="resume-section">
      <p class="section-kicker">05 · Personal</p>
      <h2 class="section-title">Strengths and interests</h2>
      <div class="card-grid">
        <article class="content-card">
          <p class="section-kicker">Strengths</p>
          <ul>
            <li>Adaptable</li>
            <li>Independent</li>
            <li>Creative</li>
            <li>Empathetic and attentive listener</li>
          </ul>
        </article>
        <article class="content-card">
          <p class="section-kicker">Interests</p>
          <ul>
            <li>Trip to China · January–March 2013</li>
            <li>Swimming</li>
            <li>Wood sculpture</li>
            <li>Writing</li>
          </ul>
        </article>
      </div>
    </section>
  `
})
export class PersonalComponent {}
