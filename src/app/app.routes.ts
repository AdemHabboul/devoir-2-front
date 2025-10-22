import { Routes } from '@angular/router';
import { VetementsComponent } from './vetements/vetements.component';
import { canActivateAuthRole } from './guards/auth-role.guard';
import { ForbiddenComponent } from './forbidden/forbidden.component';
import { UserProfileComponent } from './user-profile/user-profile.component';

export const routes: Routes = [

    {path: "vetements", 
    component : VetementsComponent, 
    canActivate: [canActivateAuthRole],    
    data: { role: 'ADMIN' }
    },
     { path: 'profile', component: UserProfileComponent },
    { path: 'forbidden', component: ForbiddenComponent }

];
