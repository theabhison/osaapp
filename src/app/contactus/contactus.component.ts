import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ContactService } from '../services/contact.service';

@Component({
  selector: 'app-contactus',
  standalone: false,
  templateUrl: './contactus.component.html',
  styleUrl: './contactus.component.scss'
})
export class ContactusComponent implements OnInit {
  contactUsForm!: FormGroup;
  isSubmitting: boolean = false;
  isLoading: boolean = false;

  constructor(private fb: FormBuilder, private contactUsService: ContactService) {}

  ngOnInit(): void {
    this.contactUsForm = this.fb.group({
      userName: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      mobileNo: [
        '',
        [Validators.required, Validators.pattern('^[0-9]{10}$')],
      ],
      enquiry: ['', Validators.required],
      enquiryDetails: ['', Validators.required],
    });


    document.addEventListener('DOMContentLoaded', () => {
      const cards: NodeListOf<HTMLElement> = document.querySelectorAll('.flip-card');
      setInterval(() => {
        cards.forEach((card: HTMLElement) => {
          card.classList.toggle('flipped');
        });
      }, 3000);
    });

  }

  onSubmit(): void {
    if (!this.contactUsForm.valid) {
      console.log('Form is invalid');
      return;
    }

    const contactDetails = this.contactUsForm.value;
    this.isLoading = true;

    this.contactUsService.addContactUs(contactDetails).subscribe(
      (response) => {
        console.log('Contact submission successful: ', response);
        this.contactUsForm.reset();
        this.isLoading = false;
      },
      (error) => {
        console.error('Error submitting contact: ', error);
        this.isLoading = false;
      }
    );
  }

  onReset(): void {
    this.contactUsForm.reset();
  }
}
