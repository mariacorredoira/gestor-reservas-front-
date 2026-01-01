import {Component, OnInit} from '@angular/core';
import {UserDetailResponse} from '../../models/user-detail-response.model';
import {HttpService} from '../../services/http/http.service';
import {UserCardComponent} from './user-card/user-card.component';
import {FormBuilder, FormGroup, FormsModule, ReactiveFormsModule} from '@angular/forms';
import {PaginationComponent} from '../../shared/pagination/pagination.component';
import {PageResponse} from '../../models/page-response.model';

@Component({
  selector: 'app-user',
  standalone: true,
  imports: [
    UserCardComponent,
    FormsModule,
    ReactiveFormsModule,
    PaginationComponent,
  ],
  templateUrl: './user.component.html',
  styleUrls: ['./user.component.css']
})
export class UserComponent implements OnInit {
  searchForm: FormGroup;

  public users: UserDetailResponse[] = [];
  public pagination?: PageResponse<UserDetailResponse>;
  public totalElements? : number;
  public sizePagination : number = 1;
  public name? : string;
  public firstSurname? : string;
  public secondSurname? : string;

  constructor(private readonly httpService: HttpService, private readonly fb: FormBuilder) {
    this.searchForm = this.fb.group({
      nombre: [''],
      primerApellido: [''],
      segundoApellido: [''],
    });
  }

  ngOnInit(): void {
    this.getUsers(1);
  }

  getUsers(page:number): void {
    this.httpService.getUsers(page, this.sizePagination, this.name, this.firstSurname, this.secondSurname).subscribe({
      next: (res) => {
        this.pagination = res;
        this.totalElements = res.total;
        this.users = res.data;
      },
      error: (err) => {
        console.log(err);
      }
    })
  }

  filterUsers() {
    this.name = this.searchForm.value.nombre;
    this.firstSurname = this.searchForm.value.primerApellido;
    this.secondSurname = this.searchForm.value.segundoApellido;
    this.getUsers(1);
  }

}
