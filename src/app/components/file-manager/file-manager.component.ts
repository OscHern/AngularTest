import { Component, OnInit } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-file-manager',
  templateUrl: './file-manager.component.html',
  styleUrls: ['./file-manager.component.scss']
})
export class FileManagerComponent implements OnInit {
  files: string[] = [];

  constructor(private http: HttpClient) {}

  ngOnInit() {
    this.loadFiles();
  }

  loadFiles() {
    this.http.get<string[]>('http://localhost:8080/api/files').subscribe(
      data => this.files = data,
      error => console.error('Error al listar archivos:', error)
    );
  }

  deleteFile(filename: string) {
    this.http.delete(`http://localhost:8080/api/files/${filename}`).subscribe(
      () => {
        alert('Archivo borrado lógicamente');
        this.loadFiles(); // Recargar lista
      },
      error => console.error('Error al borrar:', error)
    );
  }
}