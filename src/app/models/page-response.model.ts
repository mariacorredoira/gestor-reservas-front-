export interface PageResponse<T> {
  data: T[];
  page: number;
  total: number;
}
