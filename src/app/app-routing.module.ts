import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { HomeComponent } from './components/home/home.component';
import { SynchronizationComponent } from './components/synchronization/synchronization.component'
import { FileManagerComponent } from './components/file-manager/file-manager.component';

const routes: Routes = [
  { path: '', component: HomeComponent },
  { path:'synchronization', component:SynchronizationComponent },
  { path: 'file-manager', component: FileManagerComponent }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
