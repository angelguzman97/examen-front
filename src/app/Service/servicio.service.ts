import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Usuarios } from '../Dominio/Usuarios';

@Injectable({
  providedIn: 'root'
})
export class ServicioService {

  constructor(private http:HttpClient) { }
  urlLogin = 'http://localhost:9000/Api/WebService/login';
  urlListarU ='http://localhost:9000/Api/WebService/listar';
  urlPaises = 'https://restcountries.com/v3.1/all';

  login(){
    return this.http.get<Usuarios[]>(this.urlLogin);
  }

  listarU(){
    return this.http.get<Usuarios[]>(this.urlListarU);
  }

  //Este es un metodo que ya viene desde intertet, no necesita un dominio o entidad
  listarPaises(){
    return this.http.get(this.urlPaises);
  }
}
