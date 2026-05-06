import { HttpClient } from '@angular/common/http';
import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { ServicioService } from 'src/app/Service/servicio.service';

@Component({
  selector: 'app-paises',
  templateUrl: './paises.component.html',
  styleUrls: ['./paises.component.css']
})
export class PaisesComponent {
    //Botón de listar paises
    constructor(private service: ServicioService, private router: Router, http:HttpClient) { }
    //Este es un arrays que no tiene entidad o dominio, su api viene desde internet
    listPaises: any[];

    listaMonedas:any[];

    ngOnInit(): void {
      this.listarP();
    }
  
    listarP() {
      this.service.listarPaises().subscribe((data:any) => { //Se le coloca any al data porque es para cualquier tipo de datos
        console.log("Json Paises" + JSON.stringify(data));
        this.listPaises=data;
        this.router.navigate(['paises']);
       /*  this.listaMonedas = [];
            
        // Itera sobre cada país para obtener las monedas
        for (let pais of this.listPaises) {
            // Obtiene las monedas del país actual y las añade al array de monedas
            for (let moneda in pais.currencies) {
                this.listaMonedas.push(pais.currencies[moneda]);
            }
        } */

        console.log("Lista de Monedas: " + JSON.stringify(this.listaMonedas));
        /* this.router.navigate(['paises']); */
    });
}

moneda(currencies:any):String[]{
return Object.keys(currencies);
}
/* 
obtenerNombreMoneda(index: number): string {
    return this.listaMonedas[index].name;
}
 */
   /*  ngOnInit():void{
      this.service.listarPaises().subscribe((data:any)=>{
        this.listPaises=data;
        console.log(data);
        
      })
    } */

}
