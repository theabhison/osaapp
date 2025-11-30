import { Component } from '@angular/core';

@Component({
  selector: 'app-swaper',
  standalone: false,
  templateUrl: './swaper.component.html',
  styleUrl: './swaper.component.scss'
})
export class SwaperComponent {
  partners = [
    'https://www.zarla.com/images/apple-logo-2400x2400-20220512-1.png?crop=1:1,smart&width=150&dpr=2',
    'https://upload.wikimedia.org/wikipedia/commons/thumb/4/44/Microsoft_logo.svg/2048px-Microsoft_logo.svg.png',
    'https://www.logo.wine/a/logo/Google/Google-Logo.wine.svg',
    'https://www.logo.wine/a/logo/Adobe_Inc./Adobe_Inc.-Logo.wine.svg',

    'https://www.logo.wine/a/logo/Amazon_Web_Services/Amazon_Web_Services-Logo.wine.svg',
    'https://upload.wikimedia.org/wikipedia/commons/thumb/4/48/Dell_Logo.svg/2048px-Dell_Logo.svg.png',
    'https://www.logo.wine/a/logo/DigitalOcean/DigitalOcean-Logo.wine.svg',
    'https://www.zarla.com/images/apple-logo-2400x2400-20220512-1.png?crop=1:1,smart&width=150&dpr=2',
    'https://upload.wikimedia.org/wikipedia/commons/thumb/4/44/Microsoft_logo.svg/2048px-Microsoft_logo.svg.png',
    'https://www.logo.wine/a/logo/Google/Google-Logo.wine.svg',
    'https://www.logo.wine/a/logo/Adobe_Inc./Adobe_Inc.-Logo.wine.svg',

    'https://www.logo.wine/a/logo/Amazon_Web_Services/Amazon_Web_Services-Logo.wine.svg',
    'https://upload.wikimedia.org/wikipedia/commons/thumb/4/48/Dell_Logo.svg/2048px-Dell_Logo.svg.png',
    'https://www.logo.wine/a/logo/DigitalOcean/DigitalOcean-Logo.wine.svg',
    'https://www.zarla.com/images/apple-logo-2400x2400-20220512-1.png?crop=1:1,smart&width=150&dpr=2',
    'https://upload.wikimedia.org/wikipedia/commons/thumb/4/44/Microsoft_logo.svg/2048px-Microsoft_logo.svg.png',
    'https://www.logo.wine/a/logo/Google/Google-Logo.wine.svg',
    'https://www.logo.wine/a/logo/Adobe_Inc./Adobe_Inc.-Logo.wine.svg',

    'https://www.logo.wine/a/logo/Amazon_Web_Services/Amazon_Web_Services-Logo.wine.svg',
    'https://upload.wikimedia.org/wikipedia/commons/thumb/4/48/Dell_Logo.svg/2048px-Dell_Logo.svg.png',
    'https://www.logo.wine/a/logo/DigitalOcean/DigitalOcean-Logo.wine.svg',
  ];

  get doubledPartners() {
    return [...this.partners, ...this.partners];
  }

}
