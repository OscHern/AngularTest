import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { HttpClientModule } from '@angular/common/http';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { UploadComponent } from './components/upload/upload.component';
import { TableUploadComponent } from './components/table-upload/table-upload.component';
import { SynchronizationComponent } from './components/synchronization/synchronization.component';
import { TableSynchronizationComponent } from './components/table-synchronization/table-synchronization.component';
import { ErrorLogComponent } from './components/error-log/error-log.component';
import { ProcessLogComponent } from './components/process-log/process-log.component';
import { FormsModule } from '@angular/forms';
import { FileManagerComponent } from './components/file-manager/file-manager.component';
import { HelpUploadComponent } from './components/help-upload/help-upload.component';

@NgModule({
  declarations: [
    AppComponent,
    UploadComponent,
    TableUploadComponent,
    SynchronizationComponent,
    TableSynchronizationComponent,
    ErrorLogComponent,
    ProcessLogComponent,
    FileManagerComponent,
    HelpUploadComponent
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    FontAwesomeModule,
    FormsModule,
    HttpClientModule 
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
