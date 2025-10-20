import { Component, Input, Output, EventEmitter } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-table-synchronization',
  templateUrl: './table-synchronization.component.html',
  styleUrls: ['./table-synchronization.component.scss']
})
export class TableSynchronizationComponent {
  @Input() processedData: any[][] = [];
  @Input() txtContent: string = '';
  @Output() sendEvent = new EventEmitter<{ success: boolean, message: string }>();

  constructor(private http: HttpClient) {}

  sendToWebService() {
    const blob = new Blob([this.txtContent], { type: 'text/plain' });
    const formData = new FormData();
    formData.append('file', blob, 'processed.txt');

    this.http.post('http://localhost:8080/api/upload', formData).subscribe(
      response => {
        console.log('Éxito:', response);
        this.sendEvent.emit({ success: true, message: 'Finalizado' });
      },
      error => {
        console.error('Error:', error);
        this.sendEvent.emit({ success: false, message: 'Error en envío' });
      }
    );
  }
}