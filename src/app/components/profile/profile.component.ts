import { Component } from '@angular/core';

@Component({
  selector: 'app-profile',
  template: `
    <section class="profile-section">
      <div class="profile-copy">
        <p class="section-kicker">Application and website developer</p>
        <h1>Darré <span>Maxime</span></h1>
        <blockquote>“Solve one problem, and you’ll avoid a hundred others.” — Confucius</blockquote>
        <div class="contact-row">
          <a href="mailto:maxime.darr@gmail.com">maxime.darr@gmail.com</a>
          <a href="tel:+33610564484">+33 6 10 56 44 84</a>
          <span>Muret 31600</span>
        </div>
      </div>
    </section>
  `,
  styles: `
    .profile-section {
      min-height: 100svh;
      display: grid;
      place-items: center;
      text-align: center;
      padding: 3rem 1.25rem;
      color: white;
      background:
        radial-gradient(circle at 82% 18%, rgb(255 255 255 / 18%) 0 7%, transparent 7.5%),
        linear-gradient(135deg, #a47bf4 0%, #7450d4 100%);
    }
    .profile-copy { max-width: 1050px; }
    .section-kicker { color: #dcd2ff; }
    h1 {
      margin: 0;
      font-size: clamp(4rem, 11vw, 9rem);
      line-height: 0.82;
      letter-spacing: 0.04em;
      text-transform: uppercase;
    }
    h1 span { color: #14244a; }
    blockquote {
      margin: 2.25rem auto;
      font-size: clamp(1.1rem, 2.3vw, 1.8rem);
      font-weight: 600;
    }
    .contact-row {
      display: flex;
      justify-content: center;
      flex-wrap: wrap;
      gap: 0.75rem 2rem;
    }
    .contact-row a, .contact-row span {
      color: white;
      text-decoration: none;
    }
  `
})
export class ProfileComponent {}
