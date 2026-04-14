import { Routes } from '@angular/router';
import { Main } from './components/main/main';
import { Shopall } from './components/shopall/shopall';
import { About } from './components/about/about';

export const routes: Routes = [
    {
        path:"",
        component:Main
    },
    {
        path:"shopall",
        component:Shopall
    },
    {
        path:"about",
        component:About
    }

];
