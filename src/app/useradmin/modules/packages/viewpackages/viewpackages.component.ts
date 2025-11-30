import { Component } from '@angular/core';
import { PackageService } from '../../../../services/package.service';
import { ToastrService } from 'ngx-toastr';
import { MatDialog } from '@angular/material/dialog';
import { EditpackageComponent } from '../editpackage/editpackage.component';

@Component({
  selector: 'app-viewpackages',
  standalone: false,
  templateUrl: './viewpackages.component.html',
  styleUrl: './viewpackages.component.scss'
})
export class ViewpackagesComponent{
PackagesData: any[]  = [];
search: any;

isLoading: boolean = false;
isDeleteMsg = false;
conformDeleteMsg: boolean = false;
packageDeleteId: number | null = null;
searchBy: any;

constructor(
  private packagesService: PackageService,
  private tosatMsg: ToastrService ,
  private dialog:MatDialog
) {
  this.getPackages();
}

getPackages() {
  this.packagesService.getPackages().subscribe((res) => {
    this.PackagesData = res;
  });
}

onDelete(id: number) {
  this.packageDeleteId = id;
  this.conformDeleteMsg = true;
}
conformDeletePackage() {
  if (this.packageDeleteId !== null) {
    this.packagesService
      .deletePackages(this.packageDeleteId)
      .subscribe((res) => {
        console.log('Delete Packages Succesfully...!', res);
        this.isLoading = true;
        this.conformDeleteMsg = false;

        this.tosatMsg.success(
          'Data Delete successfully.',
          'Success ♥️'
        );

        setTimeout(() => {
          this.getPackages();
          this.isLoading = false;
        }, 3000);
      });
  }
}

cancleDelete() {
  this.isLoading = true;
  this.conformDeleteMsg = false;
}

openCourseDialog(packageData: any): void {
  const dialogRef = this.dialog.open(EditpackageComponent, {
    data: packageData,
    width: '500px',
  });

  dialogRef.afterClosed().subscribe(result => {
    if (result) {
      this.getPackages();
    }
  });
}
}
