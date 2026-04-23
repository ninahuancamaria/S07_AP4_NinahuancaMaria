import { Component } from '@angular/core';
import { HeaderComponent }   from './header/header';
import { HeroComponent }     from './hero/hero';
import { ServicesComponent } from './services/services';
import { BenefitsComponent } from './benefits/benefits';
import { ContactComponent }  from './contact/contact';
import { FooterComponent }   from './footer/footer';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    HeaderComponent,
    HeroComponent,
    ServicesComponent,
    BenefitsComponent,
    ContactComponent,
    FooterComponent
  ],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class AppComponent {
  title = 'PetCare';
}