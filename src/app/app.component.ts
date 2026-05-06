import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {
  title = 'ExamenFront';
  constructor(private router:Router){}

  //Procedimiento
  openCompListar(){
    this.router.navigate(["listar"]);
  }

  openCompAgregar(){
    this.router.navigate(["agregar"]);
  }
}
