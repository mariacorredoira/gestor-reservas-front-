import {Component, OnInit} from '@angular/core';
import {HttpService} from '../../services/http/http.service';
import {ActivityDetailResponse} from '../../models/activity-detail-response.model';
import {ActivityCardComponent} from './activity-card/activity-card.component';
import {MatDialog} from '@angular/material/dialog';
import {CreateActivityComponent} from '../create-activity/create-activity.component';
import {AuthService} from '../../services/auth/auth.service';


@Component({
  selector: 'app-activities',
  imports: [
    ActivityCardComponent
  ],
  templateUrl: './activities.component.html',
  styleUrl: './activities.component.css'
})
export class ActivitiesComponent implements OnInit {

  public activities: ActivityDetailResponse[] = [];

  constructor(private readonly httpService: HttpService, private readonly dialog: MatDialog,  private readonly authService: AuthService) {

  }

  ngOnInit(): void {
    this.getActivities();
  }

  getActivities() {
    this.httpService.getActivities().subscribe({
      next: (res) => {

        console.log(res)
        this.activities = res;
      },
      error: (err) => {
        console.log(err);
      }
    })
  }


  openModal() {
    const dialogRef = this.dialog.open(CreateActivityComponent, {
      width: '1500px'

    });

    dialogRef.afterClosed().subscribe(result => {
      if (result.reload) {
        this.getActivities();
      }
    });
  }

  getUserInfoRole(): string | undefined {
    return this.authService.getUser()?.role;
  }

}
