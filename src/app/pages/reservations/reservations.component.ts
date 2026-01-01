import {Component, OnInit} from '@angular/core';
import {ReservationDetailResponse} from '../../models/reserve-detail-response.model';
import {HttpService} from '../../services/http/http.service';
import {ReservationCardComponent} from './reservation-card/reservation-card.component';
import {ActivatedRoute} from '@angular/router';


@Component({
  selector: 'app-reservations',
  imports: [
    ReservationCardComponent
  ],
  templateUrl: './reservations.component.html',
  styleUrl: './reservations.component.css'
})
export class ReservationsComponent implements OnInit {

  public reservations: ReservationDetailResponse[] = [];
  public idUser?: number;

  constructor(private readonly httpService: HttpService, private readonly route: ActivatedRoute) {

  }

  ngOnInit(): void {
    this.idUser = Number(this.route.snapshot.paramMap.get('id'));
    this.manageReservations();
  }

  public manageReservations(){
    if(this.idUser){
      // Usuario seleccionado
      this.getReservationsByUserId(this.idUser);
    }else{
      // Usuario logueado
      this.getReservations();
    }

  }

  getReservations(): void {
    this.httpService.getReservation().subscribe({
      next: (res) => {
        this.reservations = res;
      },
      error: (err) => {
        console.log(err);
      }
    });

  }

  getReservationsByUserId(userId: number): any {
    this.httpService.getDetailReservation(userId).subscribe({
      next: (res) => {
        this.reservations = res;
      },
      error: (err) => {
        console.log(err);
      }
    })

  }

}
