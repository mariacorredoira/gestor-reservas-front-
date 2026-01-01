import {Component, EventEmitter, Input, OnChanges, OnInit, Output, SimpleChanges} from '@angular/core';

@Component({
  selector: 'app-pagination',
  standalone: true,
  imports: [],
  templateUrl: './pagination.component.html',
  styleUrl: './pagination.component.css'
})
export class PaginationComponent implements OnInit, OnChanges {
  @Input() totalElements?: number;
  @Input() size?: number;
  @Output() changePage = new EventEmitter<number>();
  currentPage: number;
  totalPages: number = 0;
  pages: number[] = [];

  constructor() {
    this.currentPage = 1;
  }

  ngOnChanges(changes: SimpleChanges): void {
    this.updatePagination();
  }

  ngOnInit() {
    this.updatePagination();
  }

  updatePagination() {
    const total = this.totalElements ? this.totalElements : 0;
    const size = this.size ?? 1; // evitar división por 0

    this.totalPages = Math.ceil(total / size);
    this.pages = Array.from({length: this.totalPages}, (_, i) => i + 1);

  }

  onPage(page: number) {
    this.currentPage = page;
    this.changePage.emit(page);
  }

}
