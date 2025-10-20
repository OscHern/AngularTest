import { Component, AfterViewInit, ElementRef, ViewChild } from '@angular/core';
import { faQuestionCircle } from '@fortawesome/free-solid-svg-icons';

@Component({
  selector: 'app-help-upload',
  templateUrl: './help-upload.component.html',
  styleUrls: ['./help-upload.component.scss']
})
export class HelpUploadComponent implements AfterViewInit {
  @ViewChild('vPillsTab') vPillsTab?: ElementRef;
  faQuestionCircle = faQuestionCircle;
  currentTabIndex = 0;
  totalTabs = 2;

  ngAfterViewInit(): void {
    // Delay activation to ensure DOM and Bootstrap JS are ready
    setTimeout(() => {
      if (this.vPillsTab) {
        this.activateTab(this.currentTabIndex);
      } else {
        console.warn('vPillsTab is undefined. Ensure the template reference #vPillsTab is correctly set.');
      }
    }, 0);
  }

  nextTab(): void {
    if (this.currentTabIndex < this.totalTabs - 1) {
      this.currentTabIndex++;
      this.activateTab(this.currentTabIndex);
    }
  }

  previousTab(): void {
    if (this.currentTabIndex > 0) {
      this.currentTabIndex--;
      this.activateTab(this.currentTabIndex);
    }
  }


private activateTab(index: number): void {
  if (!this.vPillsTab) {
    console.warn('Cannot activate tab: vPillsTab is undefined');
    return;
  }

  const tabButtons = this.vPillsTab.nativeElement.querySelectorAll('.nav-link');
  if (!tabButtons[index]) {
    console.warn(`Tab button at index ${index} not found`);
    return;
  }

  const button = tabButtons[index] as HTMLElement;

  // Bootstrap disponible → Usa animaciones
  if ((window as any).bootstrap && (window as any).bootstrap.Tab) {
    const tab = new (window as any).bootstrap.Tab(button);
    tab.show();
  } else {
    // Fallback manual → Funciona sin Bootstrap JS
    console.warn('Bootstrap Tab is not available. Using fallback.');
    this.manualTabSwitch(tabButtons, index);
  }
}


  private manualTabSwitch(tabButtons: NodeListOf<Element>, activeIndex: number): void {
    tabButtons.forEach((btn: Element, i: number) => {
      const buttonElement = btn as HTMLElement;
      
      // Toggle active class on button
      buttonElement.classList.toggle('active', i === activeIndex);
      buttonElement.setAttribute('aria-selected', (i === activeIndex).toString());

      // Handle tab pane
      const targetId = buttonElement.getAttribute('data-bs-target');
      if (targetId) { // ← Null check aquí
        const pane = document.querySelector(targetId) as HTMLElement | null;
        if (pane) {
          pane.classList.toggle('show', i === activeIndex);
          pane.classList.toggle('active', i === activeIndex);
        }
      }
    });
  }
}