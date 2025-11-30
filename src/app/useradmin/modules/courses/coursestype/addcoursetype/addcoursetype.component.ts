import { Component } from '@angular/core';

@Component({
  selector: 'app-addcoursetype',
  standalone: false,
  templateUrl: './addcoursetype.component.html',
  styleUrl: './addcoursetype.component.scss'
})
export class AddcoursetypeComponent {
  selectedFile: File | null = null;
  imageUrl: string = '';
  images: any[] = [];

  ngOnInit() {
    const storedData = localStorage.getItem('imagesData');
    if (storedData) {
      this.images = JSON.parse(storedData);
    }
  }

  onFileChange(event: any) {
    this.selectedFile = event.target.files[0];
    if (this.selectedFile) {
      const reader = new FileReader();
      reader.onload = () => {
        const imageData = {
          image: reader.result,
          url: this.selectedFile?.name
        };
        this.images.push(imageData);

        localStorage.setItem('imagesData', JSON.stringify(this.images));
      };
      reader.readAsDataURL(this.selectedFile);
    }
  }

  onUrlChange() {
    if (this.imageUrl) {
      const imageData = {
        image: this.imageUrl,
        url: this.imageUrl
      };
      this.images.push(imageData);

      localStorage.setItem('imagesData', JSON.stringify(this.images));
      this.imageUrl = '';
    }
  }

  onSubmit() {
    console.log('Form Submitted');
  }

}
