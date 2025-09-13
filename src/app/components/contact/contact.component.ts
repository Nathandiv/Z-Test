import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './contact.component.html',
  styleUrls: ['./contact.component.css']
})
export class ContactComponent {
  isQuoteModalOpen = false;
  isConsentModalOpen = false;

  openModal(modalId: string) {
    if (modalId === 'quote') {
      this.isQuoteModalOpen = true;
    } else if (modalId === 'consent') {
      this.isConsentModalOpen = true;
    }
  }

  closeModal(modalId: string) {
    if (modalId === 'quote') {
      this.isQuoteModalOpen = false;
    } else if (modalId === 'consent') {
      this.isConsentModalOpen = false;
    }
  }

  openConsentModal() {
    this.isConsentModalOpen = true;
  }

  closeConsentModal() {
    this.isConsentModalOpen = false;
  }
}