import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { HomeComponent } from './home/home.component';
import { NoticiaDetalheComponent } from './noticia-detalhe/home.component';

const routes: Routes = [
  { path: '', component: HomeComponent },
  { path: 'noticia/:id', component: NoticiaDetalheComponent }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }