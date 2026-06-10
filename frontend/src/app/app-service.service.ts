import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
@Injectable({
  providedIn: 'root'
})
export class AppServiceService {

  constructor(private readonly http: HttpClient) { }

    getUsers() {
    return this.http.get(
      'http://localhost:3780/users'
    );
  }
    saveUsers(data:any) {
    return this.http.post(
      'http://localhost:3780/saveUsers',data
    );
  }
}
