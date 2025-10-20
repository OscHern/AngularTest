import { Component, Input, Output, EventEmitter } from '@angular/core';
import { faCheckCircle, faTimesCircle, faSpinner } from '@fortawesome/free-solid-svg-icons';

@Component({
  selector: 'app-process-log',
  templateUrl: './process-log.component.html',
  styleUrls: ['./process-log.component.scss']
})
export class ProcessLogComponent {
  @Input() logs: { step: number, message: string, status: 'success' | 'error' | 'processing' }[] = [];
  @Output() hideLog = new EventEmitter<void>(); // Nuevo evento para ocultar
  faCheck = faCheckCircle;
  faError = faTimesCircle;
  faSpinner = faSpinner;

  getIcon(status: string) {
    if (status === 'success') return this.faCheck;
    if (status === 'error') return this.faError;
    return this.faSpinner;
  }

  onHide() {
    this.hideLog.emit();
  }
}