import { Component } from '@angular/core';
import { PackageService } from '../../../services/package.service';

@Component({
  selector: 'app-membershiplan',
  standalone: false,
  templateUrl: './membershiplan.component.html',
  styleUrl: './membershiplan.component.scss'
})
export class MembershiplanComponent {

  packageData:any[] = [];

  constructor(private packageService:PackageService){
    this.getPackages();
  }

  getPackages(){
    this.packageService.getPackages().subscribe(
      (res) => {
      this.packageData = res;
    })
  }

}
