import { Component, EventEmitter, Input, Output, ViewChild, ElementRef } from '@angular/core';
import { faUpload } from '@fortawesome/free-solid-svg-icons';

@Component({
  selector: 'app-upload',
  templateUrl: './upload.component.html',
  styleUrls: ['./upload.component.scss']
})
export class UploadComponent {
  @Output() fileUploaded = new EventEmitter<{ file: File, type: string }>();
  @Output() fileChanged = new EventEmitter<void>();
  @Input() isProcessing = false;
  @ViewChild('fileInput') fileInput!: ElementRef<HTMLInputElement>; // ← NUEVO
  
  selectedFile: File | null = null;
  selectedType: string = '';
  faUpload = faUpload;
  
  // Estados de validación
  showTypeError = false;
  showFileError = false;

  // ← NUEVO: Detectar cuando usuario ABRE input file
  onFileInputFocus() {
    // Usuario va a seleccionar archivo → LIMPIAR inmediatamente
    this.fileChanged.emit();
  }

  // Validar cuando se selecciona un tipo
  onTypeSelected() {
    this.showTypeError = false;
  }

  // ← MODIFICADO: Solo maneja SELECCIÓN (no cancel)
  onFileSelected(event: any) {
    this.showFileError = false;
    
    const file = event.target.files[0];
    
    if (file) {
      // Validar tamaño (1GB)
      if (file.size > 1024 * 1024 * 1024) { 
        alert('El archivo es mayor a 1GB. No se puede subir por rendimiento.');
        this.selectedFile = null;
        event.target.value = '';
        return;
      }
      
      this.selectedFile = file;
    } else {
      // Esto NO debería pasar, pero por si acaso
      this.selectedFile = null;
    }
  }

  // Validar y subir archivo
  uploadFile() {
    this.showTypeError = false;
    this.showFileError = false;
    
    if (!this.selectedType) {
      this.showTypeError = true;
      return;
    }
    
    if (!this.selectedFile) {
      this.showFileError = true;
      return;
    }
    
    this.fileUploaded.emit({ 
      file: this.selectedFile, 
      type: this.selectedType 
    });
    
    this.resetForm();
  }

  // Limpiar formulario después de subir
  private resetForm() {
    this.selectedFile = null;
    this.selectedType = '';
    this.showTypeError = false;
    this.showFileError = false;
    
    const fileInput = document.getElementById('inputGroupFile04') as HTMLInputElement;
    const typeSelect = document.getElementById('ControlInput1') as HTMLSelectElement;
    if (fileInput) fileInput.value = '';
    if (typeSelect) typeSelect.value = '';
  }

  get isUploadDisabled(): boolean {
    return this.isProcessing || !this.selectedFile || !this.selectedType;
  }
}