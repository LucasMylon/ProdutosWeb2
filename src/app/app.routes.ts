import { Routes } from '@angular/router';
import { Dashboard } from './components/pages/dashboard/dashboard';
import { Cadastro } from './components/pages/cadastro/cadastro';
import { Consulta } from './components/pages/consulta/consulta';
import { Edicao } from './components/pages/edicao/edicao';

export const routes: Routes = 
[
    {
        path : 'dashboard', component: Dashboard
    },
    {
        path : 'cadastro' , component: Cadastro
    },
    {
        path : 'consulta' , component: Consulta
    },
    {
        path : 'edicao:id' , component : Edicao 
    },
    {
        path : '', pathMatch : 'full' , redirectTo : '/dashboard'
    }
];
