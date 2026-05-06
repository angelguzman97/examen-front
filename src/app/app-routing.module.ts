import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { ListarComponent } from './Componentes/listar/listar.component';
import { AgregarComponent } from './Componentes/agregar/agregar.component';
import { EditarComponent } from './Componentes/editar/editar.component';
import { EliminarComponent } from './Componentes/eliminar/eliminar.component';
import { LoginComponent } from './Componentes/login/login.component';
import { InicioComponent } from './Componentes/inicio/inicio.component';
import { PaisesComponent } from './Componentes/paises/paises.component';


const routes: Routes = [
  {path:'login',component:LoginComponent},
  {path:'',redirectTo:'login',pathMatch:'full'},//Redireccionar
  {path:'login',component:LoginComponent},
  {path:'inicio',component:InicioComponent},
  {path:'paises',component:PaisesComponent},
  {path:'listar',component:ListarComponent},
  {path:'agregar', component:AgregarComponent},
  {path:'editar', component:EditarComponent},
  {path:'eliminar',component:EliminarComponent}
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
