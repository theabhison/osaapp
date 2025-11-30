import { Component, EventEmitter, HostBinding, inject, OnInit, Output } from '@angular/core';
import { MatTableDataSource } from '@angular/material/table';
import { AddpremiumService } from '../../services/addpremium.service';
import { ShowemployerComponent } from '../../modules/employers/moredetails/showemployer/showemployer.component';
import { PackageshowComponent } from '../../modules/employers/moredetails/packageshow/packageshow.component';
import { Router } from '@angular/router';
import { AddpremiumComponent } from '../addpremium/addpremium.component';
import { MatDialog } from '@angular/material/dialog';

@Component({
  selector: 'app-activedpremium',
  standalone: false,
  templateUrl: './activedpremium.component.html',
  styleUrl: './activedpremium.component.scss'
})
export class ActivedpremiumComponent implements OnInit {
  displayedColumns: string[] = ['position', 'name', 'weight', 'Premium','Interview' ];
  dataSource = new MatTableDataSource<any>([]);
  dialog = inject(MatDialog);
  currentStatus:any;



 @Output() selectedEmployer = new EventEmitter<any>();

constructor(private premium:AddpremiumService, private router:Router){

}



  ngOnInit(): void {


    this.premium.status$.subscribe((data)=>{
     this.currentStatus= data
    })
    this.premium.getPremium().subscribe({
      next:(data)=>{
        this.dataSource.data = data;
        console.log(this.dataSource +"active");
      }
    })
  }

  openDialog(dt:any) {
    this.dialog.open(ShowemployerComponent, {
      data:dt,
      height:'80vh',

    });
  }


  openDialog1(dt:any) {
    this.dialog.open(PackageshowComponent, {
      data:dt,
      height:'80vh',
      width:'400px'
    });
  }

  applyFilter(event: Event) {
    const filterValue = (event.target as HTMLInputElement).value;
    this.dataSource.filter = filterValue.trim().toLowerCase();
  }



  initiateInterview(data:string){

    this.selectedEmployer.emit(data);
    this.router.navigate(['/useradmin/mainpanel/employers/add-interview',data])
  }
  openDialo() {
    this.dialog.open(AddpremiumComponent, {

    });
  }
}
