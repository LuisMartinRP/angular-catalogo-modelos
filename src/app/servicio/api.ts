import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class Api {
  urlModelos = 'https://localhost:44334/api/Tenis/GetModelos';
  urlModelosP = 'https://api.the-sneaker-room.com/api/Tenis/GetModelos';
  
  constructor(private http: HttpClient){}

  public getModelos(): Observable<any>{
    return this.http.get<any>(this.urlModelosP);
  }
}
