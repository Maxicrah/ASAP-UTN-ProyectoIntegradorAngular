import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

interface FooterLink {
  label: string;
  url: string;
  icon: string;
}

interface FooterIcon {
  src: string;
  alt: string;
}

type FooterSection =
  | { title: string; type: 'links'; items: FooterLink[] }
  | { title: string; type: 'text'; text: string }
  | { title: string; type: 'icons'; items: FooterIcon[] };

@Component({
  selector: 'app-footer',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './footer.html',
  styleUrl: './footer.css'
})
export class Footer {
  currentYear = new Date().getFullYear();

  footerSections: FooterSection[] = [
    {
      title: 'Contacto',
      type: 'links',
      items: [
        { label: 'contacto@donapina.com', url: '#', icon: 'bi bi-envelope-fill' },
        { label: '+54 388 555-4321', url: '#', icon: 'bi bi-telephone-fill' },
        { label: 'Corrientes s/n, Humahuaca', url: '#', icon: 'bi bi-geo-alt-fill' },
      ],
    },
    {
      title: 'Quiénes somos',
      type: 'text',
      text: 'Somos una tienda online comprometida con ofrecer los mejores productos al mejor precio, con envíos rápidos y seguros.',
    },
    {
      title: 'Ayuda',
      type: 'links',
      items: [
        { label: 'Centro de soporte', url: '#', icon: 'bi bi-life-preserver' },
        { label: 'Política de privacidad', url: '#', icon: 'bi bi-shield-lock' },
        { label: 'Términos y condiciones', url: '#', icon: 'bi bi-file-earmark-text' },
      ],
    },
    {
      title: 'Medios de pago',
      type: 'icons',
      items: [
        { src: '/img/visa.png', alt: 'Visa' },
        { src: '/img/mastercard.png', alt: 'MasterCard' },
        { src: '/img/hipotecario.png', alt: 'Hipotecario' },
      ],
    },
  ];
}
