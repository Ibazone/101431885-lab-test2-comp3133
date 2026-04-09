import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Mission } from './models/mission.model';
import { MissionlistComponent } from './missionlist/missionlist.component';
import { MissionfilterComponent } from './missionfilter/missionfilter.component';
import { MissiondetailsComponent } from './missiondetails/missiondetails.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, MissionlistComponent, MissionfilterComponent, MissiondetailsComponent],
  template: `
    <div class="page">
      <header class="hero">
        <h1>SpaceX Mission Explorer</h1>
        <p>COMP3133 Lab Test 2</p>
      </header>

      <app-missionfilter
        [selectedYear]="selectedYear"
        (yearSelected)="onYearSelected($event)">
      </app-missionfilter>

      <div class="layout">
        <app-missionlist
          class="left"
          [selectedYear]="selectedYear"
          (missionSelected)="onMissionSelected($event)">
        </app-missionlist>

        <app-missiondetails
          class="right"
          [mission]="selectedMission">
        </app-missiondetails>
      </div>
    </div>
  `,
  styles: [`
    .page {
      padding: 24px;
      max-width: 1200px;
      margin: 0 auto;
    }

    .hero {
      text-align: center;
      margin-bottom: 20px;
    }

    .hero h1 {
      margin: 0 0 8px;
      font-size: 2rem;
    }

    .hero p {
      margin: 0;
      color: #6b7280;
    }

    .layout {
      display: grid;
      grid-template-columns: 2fr 1fr;
      gap: 20px;
      align-items: start;
    }

    @media (max-width: 900px) {
      .layout {
        grid-template-columns: 1fr;
      }
    }
  `]
})
export class AppComponent {
  selectedYear = '';
  selectedMission: Mission | null = null;

  onYearSelected(year: string): void {
    this.selectedYear = year;
    this.selectedMission = null;
  }

  onMissionSelected(mission: Mission): void {
    this.selectedMission = mission;
  }
}
