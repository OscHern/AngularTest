import { Component } from '@angular/core';
import * as XLSX from 'xlsx';
import { HttpClient } from '@angular/common/http';
import { faQuestionCircle } from '@fortawesome/free-solid-svg-icons';

@Component({
  selector: 'app-synchronization',
  templateUrl: './synchronization.component.html',
  styleUrls: ['./synchronization.component.scss']
})
export class SynchronizationComponent {
  fileInfo: { name: string, columns: number, rows: number, sheets: number } | null = null;
  showTableSync = false;
  showProcessLog = false;
  processedData: any[][] = [];
  txtContent: string = '';
  errors: { type: string, row: number, column: number, message: string }[] = [];
  processLogs: { step: number, message: string, status: 'success' | 'error' | 'processing' }[] = [];
  isProcessing = false;
  faQuestionCircle = faQuestionCircle;

  constructor(private http: HttpClient) { }

  onFileChanged() {
    this.resetState();
  }

  onFileUpload(event: { file: File, type: string }) {
    // Reiniciar todas las variables y ocultar componentes
    this.resetState();

    // Iniciar nueva carga
    this.isProcessing = true;
    this.showProcessLog = true; // Mostrar log al cargar archivo
    this.addLog(1, 'Carga de archivo', 'processing');

    const reader = new FileReader();

    // Enviar Excel al backend para guardar con rename por fecha
    const formData = new FormData();
    formData.append('file', event.file);
    this.http.post('http://localhost:8080/api/files/save', formData).subscribe(
      response => {
        this.addLog(1, 'Archivo Excel guardado y renombrado en el servidor', 'success');
        // Proceder con procesamiento local y generación de TXT
        this.processFile(event.file, event.type);
      },
      error => {
        this.addLog(1, 'Error al guardar archivo Excel en el servidor', 'error');
        console.error('Error:', error);
        // Continuar procesamiento local a pesar del error en guardado (opcional: puedes detener aquí si es crítico)
        this.processFile(event.file, event.type);
      }
    );
  }

  private processFile(file: File, type: string) {
    const reader = new FileReader();
    reader.onload = (e: any) => {
      try {
        const data = e.target.result;
        const workbook = XLSX.read(data, { type: 'binary' });

        const sheet1Name = workbook.SheetNames[0];
        const sheet1 = workbook.Sheets[sheet1Name];
        const jsonSheet1: any[][] = XLSX.utils.sheet_to_json(sheet1, { header: 1, raw: true }) as any[][];

        if (workbook.SheetNames.length > 1) {
          const sheet2Name = workbook.SheetNames[1];
          const sheet2 = workbook.Sheets[sheet2Name];
          for (const cell in sheet2) {
            if (sheet2[cell].l) {
              const target = sheet2[cell].l?.Target;
              if (target && (target.startsWith('#') || target.startsWith('http') || target.startsWith('https'))) {
                sheet2[cell].l = undefined;
              }
            }
          }
          workbook.Sheets[sheet2Name] = sheet2;
        }

        const rows = jsonSheet1.length;
        const columns = jsonSheet1[0]?.length || 0;
        const sheets = workbook.SheetNames.length;

        this.fileInfo = { name: file.name, columns, rows, sheets };

        this.addLog(2, `Análisis por tipo: ${type}`, 'processing');

        this.validateData(jsonSheet1, type);

        if (this.errors.length > 0) {
          this.addLog(3, 'Errores encontrados', 'error');
          this.isProcessing = false;
          return;
        }

        this.addLog(3, 'Analizado y preparado para enviar', 'success');

        this.txtContent = this.generatePipeSeparatedTxt(jsonSheet1);
        this.showTableSync = true;
        this.processedData = jsonSheet1;
        this.addLog(4, 'Datos listos para enviar', 'processing');
        this.isProcessing = false;
      } catch (error) {
        this.addLog(1, 'Error en carga de archivo', 'error');
        console.error('Error:', error);
        this.isProcessing = false;
      }
    };
    reader.onerror = () => {
      this.addLog(1, 'Error al leer el archivo', 'error');
      this.isProcessing = false;
    };
    reader.readAsBinaryString(file);
  }

  resetState() {
    // Limpiar todas las variables y ocultar componentes
    this.fileInfo = null;
    this.showTableSync = false;
    this.showProcessLog = false;
    this.processedData = [];
    this.txtContent = '';
    this.errors = [];
    this.processLogs = [];
    this.isProcessing = false;
  }
  

  validateData(data: any[][], type: string) {
    if (data[0].length !== 4) {
      this.errors.push({ type, row: 0, column: 0, message: 'Debe tener exactamente 4 columnas' });
      return;
    }

    for (let row = 1; row < data.length; row++) {
      const cells = data[row];
      if (!cells || cells.length < 4) {
        this.errors.push({ type, row: row + 1, column: 0, message: 'Fila incompleta' });
        continue;
      }
      if (type === 'rrhh') {
        if (typeof cells[0] !== 'string') this.errors.push({ type, row: row + 1, column: 1, message: 'Nombre debe ser texto' });
        if (typeof cells[1] !== 'string') this.errors.push({ type, row: row + 1, column: 2, message: 'Apellido debe ser texto' });
        const dateRegex = /^\d{4}-\d{2}-\d{2}$/;
        // if (!dateRegex.test(cells[2]) || isNaN(Date.parse(cells[2]))) {
        //  this.errors.push({ type, row: row + 1, column: 3, message: 'Fecha debe ser válida (YYYY-MM-DD)' });
        //}
        const monto = parseFloat(cells[3]);
        if (isNaN(monto) || !/^\d+(\.\d{2}|\.\d{4})?$/.test(cells[3].toString())) {
          this.errors.push({ type, row: row + 1, column: 4, message: 'Monto debe tener 2 o 4 decimales' });
        }
      } else if (type === 'contabilidad') {
        if (isNaN(parseFloat(cells[0]))) this.errors.push({ type, row: row + 1, column: 1, message: 'ID debe ser número' });
        if (typeof cells[1] !== 'string') this.errors.push({ type, row: row + 1, column: 2, message: 'Nombre debe ser texto' });
        if (typeof cells[2] !== 'string') this.errors.push({ type, row: row + 1, column: 3, message: 'Dirección debe ser texto' });
        const monto = parseFloat(cells[3]);
        if (isNaN(monto) || !/^\d+(\.\d{2}|\.\d{4})?$/.test(cells[3].toString())) {
          this.errors.push({ type, row: row + 1, column: 4, message: 'Monto debe tener 2 o 4 decimales' });
        }
      }
    }
  }

  generatePipeSeparatedTxt(data: any[][]): string {
    return data.map(row => row.join('|')).join('\n');
  }

  addLog(step: number, message: string, status: 'success' | 'error' | 'processing') {
    this.processLogs.push({ step, message, status });
  }

  onSendToService(event: { success: boolean, message: string }) {
    if (event.success) {
      this.addLog(5, event.message, 'success');
    } else {
      this.addLog(5, event.message, 'error');
    }
    this.isProcessing = false;
  }
}