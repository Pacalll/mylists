import { NgModule, isDevMode } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { provideHttpClient, withInterceptors } from '@angular/common/http';
import { authInterceptor } from './interceptors/auth';
import { LoginComponent } from './pages/login/login.component';
import { FormsModule } from '@angular/forms';
import { ServiceWorkerModule } from '@angular/service-worker';
import { UserMenuComponent } from './pages/user-menu/user-menu.component';
import { OverviewComponent } from './pages/overview/overview.component';
import { ListDetailComponent } from './pages/list-detail/list-detail.component';
import { NoteDetailComponent } from './pages/note-detail/note-detail.component';

@NgModule({
  declarations: [
    AppComponent,
    LoginComponent,
    UserMenuComponent,
    OverviewComponent,
    ListDetailComponent,
    NoteDetailComponent
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    FormsModule,
    ServiceWorkerModule.register('ngsw-worker.js', {
      enabled: !isDevMode(),
      // Register the ServiceWorker as soon as the application is stable
      // or after 30 seconds (whichever comes first).
      registrationStrategy: 'registerWhenStable:30000'
    })
  ],
  providers: [provideHttpClient(withInterceptors([authInterceptor]))],
  bootstrap: [AppComponent]
})
export class AppModule { }
