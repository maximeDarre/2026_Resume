import { Component, HostListener, signal } from '@angular/core';
import { ProfileComponent } from './components/profile/profile.component';
import { SkillsComponent } from './components/skills/skills.component';
import { ExperienceComponent } from './components/experience/experience.component';
import { EducationComponent } from './components/education/education.component';
import { TechnologyComponent } from './components/technology/technology.component';
import { PersonalComponent } from './components/personal/personal.component';
import { OfficialResumeComponent } from './components/official-resume/official-resume.component';

@Component({
  selector: 'app-root',
  imports: [
    ProfileComponent,
    SkillsComponent,
    ExperienceComponent,
    EducationComponent,
    TechnologyComponent,
    PersonalComponent,
    OfficialResumeComponent,
  ],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  protected readonly activeSection = signal(0);
  protected readonly sections = [
    'Profile',
    'Skills',
    'Experience',
    'Education',
    'Technology',
    'About',
    'Résumé',
  ];

  @HostListener('window:scroll')
  protected updateActiveSection(): void {
    if (typeof document === 'undefined') return;

    const elements = Array.from(
      document.querySelectorAll<HTMLElement>('[data-resume-section]')
    );
    const targetLine = window.innerHeight * 0.45;
    let nearestIndex = 0;
    let nearestDistance = Number.POSITIVE_INFINITY;

    elements.forEach((element, index) => {
      const rect = element.getBoundingClientRect();
      const distance = Math.abs(rect.top + rect.height * 0.25 - targetLine);
      if (distance < nearestDistance) {
        nearestDistance = distance;
        nearestIndex = index;
      }
    });

    this.activeSection.set(nearestIndex);
  }

  protected scrollToSection(index: number): void {
    if (typeof document === 'undefined') return;
    document
      .querySelectorAll<HTMLElement>('[data-resume-section]')
      [index]?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
}
