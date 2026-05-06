import { Router } from '@angular/router';
import { ServicioService } from './../../Service/servicio.service';
import { Component } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-inicio',
  templateUrl: './inicio.component.html',
  styleUrls: ['./inicio.component.css']
})
export class InicioComponent {
   //Botón de listar paises
  constructor(private service: ServicioService, private router: Router, http:HttpClient) { }
/*  //Este es un arrays que no tiene entidad o dominio, su api viene desde internet
  listPaises: any[];
  ngOnInit(): void {
    this.listarP
  }

  listarP() {
    this.service.listarPaises().subscribe((data: any) => { //Se le coloca any al data porque es para cualquier tipo de datos
      console.log("Json Paises" + JSON.stringify(data));
      this.listPaises = data;
      this.router.navigate(['paises']);

    });
    console.log("Json paises"+this.listPaises);
    
  } */

  openCompPaises(){
    this.router.navigate(["paises"]);
  }
}
