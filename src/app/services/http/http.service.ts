import {Injectable} from '@angular/core';
import {HttpClient, HttpParams} from '@angular/common/http';
import {firstValueFrom, Observable} from 'rxjs';
import {UserRequest} from "../../models/user-request.model";
import {LoginRequest} from '../../models/login-request.model';
import {RegisterResponse} from '../../models/register-response.model';
import {LoginResponse} from '../../models/login-response.model';
import {ActivityDetailResponse} from '../../models/activity-detail-response.model';
import {ReserveRequest} from '../../models/reserve-request..model';
import {ReserveResponse} from '../../models/reserve-response.model';
import {ReservationDetailResponse} from '../../models/reserve-detail-response.model';
import {UserDetailResponse} from '../../models/user-detail-response.model';
import {ActivityRequest} from '../../models/activity-request.model';
import {PageResponse} from '../../models/page-response.model';

@Injectable({
  providedIn: 'root'
})
export class HttpService {
  private baseUrl = 'http://localhost:8080';

  constructor(private readonly http: HttpClient) {
  }


  register(userRequest: UserRequest): Observable<RegisterResponse> {
    console.log("entra register");
    console.log(userRequest);
    return this.http.post<RegisterResponse>(`${this.baseUrl}/users`, userRequest);
  }

  login(loginRequest: LoginRequest): Observable<LoginResponse> {
    return this.http.post<LoginResponse>(`${this.baseUrl}/users/login`, loginRequest);
  }

  reserve(reserveRequest: ReserveRequest): Observable<ReserveResponse> {
    return this.http.post<ReserveResponse>(`${this.baseUrl}/reservations`, reserveRequest);
  }

  getActivities(): Observable<ActivityDetailResponse[]> {
    return this.http.get<ActivityDetailResponse[]>(`${this.baseUrl}/activities`);
  }

  getDetails(activityId: number): Observable<ActivityDetailResponse> {
    return this.http.get<ActivityDetailResponse>(`${this.baseUrl}/activities/${activityId}`);
  }

  getReservation(): Observable<ReservationDetailResponse[]> {
    return this.http.get<ReservationDetailResponse[]>(`${this.baseUrl}/reservations`);
  }

  createActivity(activityRequest: ActivityRequest): Observable<ActivityDetailResponse> {
    return this.http.post<ActivityDetailResponse>(`${this.baseUrl}/activities`, activityRequest);
  }

  updateActivity(activityId: number, activityRequest: ActivityRequest):  Observable<ActivityDetailResponse>{
    return this.http.put<ActivityDetailResponse>(`${this.baseUrl}/activities/${activityId}`, activityRequest);
  }


  deleteReservation(activityId: number): Observable<void> {
    return this.http.delete<void>(`${this.baseUrl}/reservations/${activityId}`);
  }

  deleteReservationByIdUserAndIdActivity(idUser: number, activityId: number): Observable<void>{
    return this.http.delete<void>(`${this.baseUrl}/reservations/user/${idUser}/activity/${activityId}`);
  }

  getDetailReservation(idUser: number): Observable<ReservationDetailResponse[]>{
    return this.http.get<ReservationDetailResponse[]>(`${this.baseUrl}/reservations/user/${idUser}`);
  }

  getUserInfo(): Observable<UserDetailResponse> {
    return this.http.get<UserDetailResponse>(`${this.baseUrl}/users/info`);
  }

  getUsers(page: number, size: number, name?: string, firstSurname?: string, secondSurname?: string): Observable<PageResponse<UserDetailResponse>> {
    let url = `${this.baseUrl}/users`;

    let params = new HttpParams();
    params = params.set('page',page);
    params = params.set('size',size);

    if (name) {
      params = params.set('name', name);
    }
    if (firstSurname) {
      params = params.set('firstSurname', firstSurname);
    }
    if (secondSurname) {
      params = params.set('secondSurname', secondSurname);
    }

    return this.http.get<PageResponse<UserDetailResponse>>(url, {params});
  }

  deleteUser(userId: number): Observable<void> {
    return this.http.delete<void>(`${this.baseUrl}/users/${userId}`);
  }

  deleteActivity(activityId: number): Observable<void> {
    return this.http.delete<void>(`${this.baseUrl}/activities/${activityId}`);
  }


}

