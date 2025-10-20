import { Component, Input } from '@angular/core';
import { faFile } from '@fortawesome/free-solid-svg-icons';

@Component({
  selector: 'app-table-upload',
  templateUrl: './table-upload.component.html',
  styleUrls: ['./table-upload.component.scss']
})
export class TableUploadComponent  {
  faFile = faFile;
  @Input() fileInfo: { name: string, columns: number, rows: number, sheets: number } | null = null;

  closeAlert(): void {  this.fileInfo = null; }

}
