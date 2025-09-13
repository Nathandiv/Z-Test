import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-faq',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './faq.component.html',
  styleUrls: ['./faq.component.css']
})
export class FaqComponent {
  faqCategories = [
    { id: 'general', name: 'General', active: true },
    { id: 'pricing', name: 'Pricing & Packages', active: false },
    { id: 'booking', name: 'Booking Process', active: false },
    { id: 'technical', name: 'Technical', active: false }
  ];

  faqs = [
    {
      category: 'general',
      question: 'What types of photography and videography services do you offer?',
      answer: 'We specialize in wedding photography, corporate videography, portrait sessions, event coverage, commercial photography, and music video production. Our team brings professional expertise to capture your special moments with artistic vision and technical precision.',
      isOpen: false
    },
    {
      category: 'general',
      question: 'How far in advance should I book your services?',
      answer: 'We recommend booking 3-6 months in advance for weddings and major events to ensure availability. For corporate projects and portrait sessions, 2-4 weeks advance booking is typically sufficient. However, we can sometimes accommodate shorter notice depending on our schedule.',
      isOpen: false
    },
    {
      category: 'general',
      question: 'Do you travel for shoots?',
      answer: 'Yes! We\'re available for destination shoots worldwide. We love traveling to capture your special moments in unique locations. Travel costs may apply depending on location and duration, which will be discussed during the consultation process.',
      isOpen: false
    },
    {
      category: 'pricing',
      question: 'What\'s included in your music video packages?',
      answer: 'Our packages typically include creative direction, professional filming, editing, and color grading. Our Emerging Artist package starts at R18,999 for a single music video, while our Celebrity package at R85,999 includes multiple videos, drone footage, and extended post-production.',
      isOpen: false
    },
    {
      category: 'pricing',
      question: 'Do you offer payment plans?',
      answer: 'Yes, we offer flexible payment plans to make our services accessible. Typically, we require a 50% deposit to secure your booking, with the remaining balance due on completion. We can also arrange custom payment schedules for larger music video productions.',
      isOpen: false
    },
    {
      category: 'pricing',
      question: 'Are there any additional costs I should know about?',
      answer: 'Our quoted prices include all standard services mentioned in your chosen package. Additional costs may apply for travel outside Cape Town, extra shooting days, rush delivery, or special requests like helicopter shots or additional crew members.',
      isOpen: false
    },
    {
      category: 'booking',
      question: 'What\'s your booking process?',
      answer: 'Our booking process is simple: 1) Initial consultation to discuss your vision, 2) Detailed planning including timeline and shot lists, 3) Contract signing and deposit payment, 4) Professional shooting on your scheduled date, 5) Post-production and delivery of final images/videos.',
      isOpen: false
    },
    {
      category: 'booking',
      question: 'What happens if I need to cancel or reschedule?',
      answer: 'We understand that plans can change. If you need to cancel or reschedule, please contact us as soon as possible. Our cancellation policy varies depending on the notice period - full details are provided in your contract. We\'re generally flexible and will work with you to find a solution.',
      isOpen: false
    },
    {
      category: 'booking',
      question: 'Can I see examples of your previous work?',
      answer: 'Absolutely! We encourage you to browse our portfolio on our website to see examples of our photography and videography work. We can also provide additional samples specific to your type of event or project during our consultation.',
      isOpen: false
    },
    {
      category: 'technical',
      question: 'How long until I receive my photos and videos?',
      answer: 'Edited photos are typically delivered within 2-3 weeks after your shoot, while video productions may take 4-6 weeks depending on complexity. For urgent projects, we offer rush delivery options. You\'ll receive a preview gallery within 48 hours for most events.',
      isOpen: false
    },
    {
      category: 'technical',
      question: 'What equipment do you use?',
      answer: 'We use professional-grade cameras, lenses, lighting equipment, and audio gear from top manufacturers like Canon, Sony, and Profoto. Our equipment is regularly maintained and updated to ensure we deliver the highest quality results for every project.',
      isOpen: false
    },
    {
      category: 'technical',
      question: 'Do you provide raw files or unedited footage?',
      answer: 'Our standard packages include professionally edited images and videos. Raw files or unedited footage can be provided upon request for an additional fee, as they require additional storage and transfer arrangements. Most clients find our edited deliverables meet all their needs.',
      isOpen: false
    }
  ];

  activeCategory = 'general';

  get filteredFaqs() {
    return this.faqs.filter(faq => faq.category === this.activeCategory);
  }

  setActiveCategory(categoryId: string) {
    this.activeCategory = categoryId;
    this.faqCategories.forEach(cat => {
      cat.active = cat.id === categoryId;
    });
  }

  toggleFaq(faq: any) {
    faq.isOpen = !faq.isOpen;
  }
}