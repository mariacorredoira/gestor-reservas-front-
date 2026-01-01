import {Component, EventEmitter, Input, Output} from '@angular/core';
import {ActivityDetailResponse} from '../../../models/activity-detail-response.model';
import {DatePipe} from '@angular/common';
import {RouterLink} from '@angular/router';
import {HttpService} from '../../../services/http/http.service';
import {ToastService} from '../../../services/toast/toast.service';
import {MatDialog} from '@angular/material/dialog';
import {CreateActivityComponent} from '../../create-activity/create-activity.component';
import {AuthService} from '../../../services/auth/auth.service';

@Component({
  selector: 'app-activity-card',
  imports: [
    DatePipe,
    RouterLink
  ],
  templateUrl: './activity-card.component.html',
  styleUrl: './activity-card.component.css'
})
export class ActivityCardComponent {
  @Input() activity?: ActivityDetailResponse;
  @Output() activityDeleted = new EventEmitter<void>();
  @Output() activityUpdated = new EventEmitter<void>();


  constructor(private readonly httpService: HttpService, private readonly toastService: ToastService, private readonly dialog: MatDialog, private readonly authService: AuthService) {

  }

  openUpdateModal(): void {

    const dialogRef = this.dialog.open(CreateActivityComponent, {
      width: '1500px',
      data: {id: this.activity?.id}
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result.reload) {
        this.activityUpdated.emit();
      }
    });

  }


  onSubmit() {
    const activityId = this.activity?.id;
    if (!activityId) return;
    this.httpService.deleteActivity(activityId).subscribe({
      next: (response) => {
        this.toastService.show('Actividad borrada con éxito', false);
        this.activityDeleted.emit();
      },
      error: (err) => {
        this.toastService.show('Error al borrar la actividad', true);
      }
    })
  }

  getUserInfoRole(): string | undefined {
    return this.authService.getUser()?.role;
  }

}
