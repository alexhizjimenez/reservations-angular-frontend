import { Component, inject, signal } from '@angular/core';
import { ReservationService } from '../../services/reservation.service';
import { MatButtonModule } from '@angular/material/button';
import { PdfViewerModule } from 'ng2-pdf-viewer';
import { MatDividerModule } from '@angular/material/divider';

@Component({
  selector: 'app-report',
  imports: [MatButtonModule, PdfViewerModule, MatDividerModule],
  templateUrl: './report.component.html',
  styleUrl: './report.component.css',
})
export class ReportComponent {
  private readonly reservationService = inject(ReservationService);

  protected $pdfSrc = signal<string>('');

  viewReport() {
    this.reservationService.generateReport().subscribe(data => {
      const url = window.URL.createObjectURL(data);
      this.$pdfSrc.set(url);
    });
  }


  downloadReport() {
    this.reservationService.generateReport().subscribe(data => {
      const url = window.URL.createObjectURL(data);
      const a = document.createElement('a');
      a.setAttribute('style', 'display:none;');
      document.body.appendChild(a);
      a.href = url;
      a.download = 'report.pdf';
      a.click();
      window.URL.revokeObjectURL(url);
      a.remove();
    });
  }

}
