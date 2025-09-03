import { Routes } from '@angular/router';
import { HomeComponent } from './pages/home/home.component';
import { LoginComponent } from './pages/login/login.component';
import { RegisterComponent } from './pages/register/register.component';
import { ComponentListComponent } from './pages/component-list/component-list.component';
import { ComponentDetailComponent } from './pages/component-detail/component-detail.component';
import { BuildEditorComponent } from './pages/build-editor/build-editor.component';
import { ProfileComponent } from './pages/profile/profile.component';
import { authGuard } from './core/guards/auth.guard';
import { PublicBuildsComponent } from './pages/public-builds/public-builds.component';

export const routes: Routes = [
  { path: '', component: HomeComponent },
  { path: 'login', component: LoginComponent },
  { path: 'register', component: RegisterComponent },
  { path: 'components', component: ComponentListComponent },
  { path: 'component/:id', component: ComponentDetailComponent },
  { path: 'builds', component: PublicBuildsComponent },
  { 
    path: 'my-builds/new', 
    component: BuildEditorComponent, 
    canActivate: [authGuard] 
  },
  { 
    path: 'my-builds/edit/:id', 
    component: BuildEditorComponent, 
    canActivate: [authGuard] 
  },
  { 
    path: 'profile', 
    component: ProfileComponent, 
    canActivate: [authGuard] 
  },
  { path: '**', redirectTo: '' } // Redirect to home for any other route
];