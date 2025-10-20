import { Component } from '@angular/core';
import { faCoffee, faSync, faUpload } from '@fortawesome/free-solid-svg-icons';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent {
  title = 'myAngFamily';
  faCoffee = faCoffee;
  faSync = faSync;
  faUpload = faUpload;
}