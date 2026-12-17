import { Component } from '@angular/core';

@Component({
  selector: 'app-education',
  template: `
    <section class="resume-section">
      <p class="section-kicker">03 · Qualifications</p>
      <h2 class="section-title">Education</h2>
      <div class="card-grid">
        <article class="content-card">
          <p class="section-kicker">2023</p>
          <h3>SAP ABAP Developer training</h3>
          <p>Aelion · Toulouse</p>
        </article>
        <article class="content-card">
          <p class="section-kicker">2022 · BAC +3/+4</p>
          <h3>Application Designer and Developer</h3>
          <p>LDNR Formation · Labège</p>
        </article>
        <article class="content-card">
          <p class="section-kicker">2020 · BTS</p>
          <h3>Web and Mobile Web Developer</h3>
          <p>Adrar Formation · Ramonville</p>
        </article>
      </div>
    </section>
  `
})
export class EducationComponent {}
