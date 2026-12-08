import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { LoginComponent } from './pages/login/login.component';
import { requireAuthGuard } from './guards/requireAuth.guard';
import { requireGuestGuard } from './guards/requireGuest.guard';
import { ListDetailComponent } from './pages/list-detail/list-detail.component';
import { OverviewComponent } from './pages/overview/overview.component';
import { NoteDetailComponent } from './pages/note-detail/note-detail.component';

const routes: Routes = [
  { path: '', component: LoginComponent, canActivate: [requireGuestGuard] },
  { path: 'home', component: OverviewComponent, canActivate: [requireAuthGuard] },
  { path: 'lists/:id', component: ListDetailComponent, canActivate: [requireAuthGuard] },
  { path: 'lists', redirectTo: 'home', pathMatch: 'full' },
  { path: 'notes/:id', component: NoteDetailComponent, canActivate: [requireAuthGuard] },
  { path: '**', redirectTo: '' }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule {}