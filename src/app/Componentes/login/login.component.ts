import { HttpClient } from '@angular/common/http';
import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { Usuarios } from 'src/app/Dominio/Usuarios';

import { ServicioService } from 'src/app/Service/servicio.service';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent {
  form: FormGroup;

  /*FormBuilder: Construir los formularios,
    Router: enrutar o navegar hacia los componentes,
    Service: consumir un servicio(web service),
    HttpClient: lanzar peticiones al servidor
    private service:ServicioService, private http:HttpClient*/
  constructor(private formBuilder: FormBuilder, private router: Router, private http:HttpClient) {
    this.form = this.formBuilder.group({
      //Si el campo está vacio que me lo requiera
      correo: ['', Validators.required],
      password: ['', Validators.required],
    });
  }

  loginPruebaLocal() {
    const correo = this.form.value.correo;
    const password = this.form.value.password;

    console.log("Correo:" + correo);
    console.log("Password:" + password);

    if (correo == "f@hotmail.com" && password == "12345" && this.form.valid) {
      this.router.navigate(["inicio"]);
    } else {
      alert('Error al iniciar sesion. Coreo o contraseña incorrecta')
    }
  }

  /* Para la visibilidad del password en las versiones recientes pone automaticamente y se coloca manualmente cuando son versiones anteriores
   */

  hidePassword: boolean = true;

  verPassword() {
    this.hidePassword = !this.hidePassword;
  }
  //Crear un nuevo usuario
  usuario: Usuarios = new Usuarios();

  login(){
    const usuarioAutenticar = {
      correo: this.form.value.correo,
      password: this.form.value.password,
    };
    console.log("Correo:" + usuarioAutenticar);
    console.log("password:"+JSON.stringify(usuarioAutenticar));
    
    return this.http.post<Usuarios>('http://localhost:9000/Api/WebService/login',usuarioAutenticar).subscribe(
    //funcion lambda para validar usuario  
    (data:Usuarios) =>{
      if(data){
        this.router.navigate(['inicio']);
      }else{
        alert("Error al iniciar sesión. Usuario o contraseña incorrecta");
      }
      }
    );

  }
}
