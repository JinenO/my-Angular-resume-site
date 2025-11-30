import { Routes } from '@angular/router';
import { HobbyComponent } from './hobby/hobby.component';
import { ContactComponent } from './contact/contact.component';
import { HomeComponent } from './home/home.component';


export const routes: Routes = [
    { path: '', component: HomeComponent },
    { path: 'hobbies',component: HobbyComponent},
    { path: 'contact', component: ContactComponent},
];
