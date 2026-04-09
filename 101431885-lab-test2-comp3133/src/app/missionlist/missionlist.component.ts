import { Component, EventEmitter, Input, OnChanges, OnInit, Output, SimpleChanges } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Mission } from '../models/mission.model';
import { SpacexService } from '../services/spacex.service';

@Component({
  selector: 'app-missionlist',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './missionlist.component.html',
  styleUrl: './missionlist.component.css'
})
export class MissionlistComponent implements OnInit, OnChanges {
  @Input() selectedYear = '';
  @Output() missionSelected = new EventEmitter<Mission>();

  missions: Mission[] = [];
  loading = false;
  error = '';

  constructor(private spacexService: SpacexService) {}

  ngOnInit(): void {
    this.loadMissions();
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['selectedYear'] && !changes['selectedYear'].firstChange) {
      this.loadMissions();
    }
  }

  loadMissions(): void {
    this.loading = true;
    this.error = '';

    const request = this.selectedYear
      ? this.spacexService.getMissionsByYear(this.selectedYear)
      : this.spacexService.getMissions();

    request.subscribe({
      next: (data) => {
        this.missions = data;
        this.loading = false;
      },
      error: () => {
        this.error = 'Unable to load SpaceX missions right now.';
        this.loading = false;
      }
    });
  }

  selectMission(mission: Mission): void {
    this.missionSelected.emit(mission);
  }
}
