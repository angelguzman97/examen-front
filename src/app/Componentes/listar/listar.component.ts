import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { Usuarios } from 'src/app/Dominio/Usuarios';
import { ServicioService } from 'src/app/Service/servicio.service';

@Component({
  selector: 'app-listar',
  templateUrl: './listar.component.html',
  styleUrls: ['./listar.component.css']
})
export class ListarComponent {
  usuarios: Usuarios[];

  constructor(private router:Router, private service:ServicioService){ }

  ngOnInit():void{
    this.service.listarU().subscribe(data=>{
      this.usuarios=data;
      console.log(data);
      
    })
  }
}
