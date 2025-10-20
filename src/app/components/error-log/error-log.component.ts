import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-error-log',
  templateUrl: './error-log.component.html',
  styleUrls: ['./error-log.component.scss']
})
export class ErrorLogComponent {
    @Input() errors: { type: string, row: number, column: number, message: string }[] = [];
}
