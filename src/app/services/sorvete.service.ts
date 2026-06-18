import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { ISabor } from '../models/sabor';

@Injectable({
  providedIn: 'root'
})
export class SorveteService {

  private readonly apiUrl="http://localhost:3001/sabores";

  constructor(private http: HttpClient) { }

  getSabores(): Observable<ISabor[]>{
    return this.http.get<ISabor[]>(this.apiUrl);
  }
}
