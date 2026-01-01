import {Component, EventEmitter, Input, Output} from '@angular/core';
import {ReservationDetailResponse} from '../../../models/reserve-detail-response.model';
import {DatePipe} from '@angular/common';
import {HttpService} from '../../../services/http/http.service';
import {ToastService} from '../../../services/toast/toast.service';

@Component({
  selector: 'app-reservation-card',
  imports: [
    DatePipe
  ],
  templateUrl: './reservation-card.component.html',
  styleUrl: './reservation-card.component.css'
})
export class ReservationCardComponent {
  @Input() reservation?: ReservationDetailResponse;
  @Input() idUser?: number;
  @Output() reservationDeleted = new EventEmitter<void>();


  constructor(private readonly httpService: HttpService, private readonly toastService: ToastService) {

  }

  cancelReservation() {
    if (!this.reservation) {
      return;
    }

    const activityId = this.reservation.activity.id;

    if(this.idUser) {
      this.httpService.deleteReservationByIdUserAndIdActivity(this.idUser, activityId).subscribe({
        next: (response) => {
          this.toastService.show('Reserva del usuario borrada con éxito', false);
          this.reservationDeleted.emit();
        },
        error: (err) => {
          this.toastService.show('Error al borrar la reserva del usuario', true);
        }
      })
    }else{
      this.httpService.deleteReservation(activityId).subscribe({
        next: (response) => {
          this.toastService.show('Reserva borrada con éxito', false);
          this.reservationDeleted.emit();
        },
        error: (err) => {
          this.toastService.show('Error al borrar la reserva', true);
        }

      });

    }


  }
}
