import { Component, inject, Inject } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialog } from '@angular/material/dialog';
export class DialogContentExample {

}
@Component({
  selector: 'app-coursedialogbox',
  standalone: false,
  templateUrl: './coursedialogbox.component.html',
  styleUrl: './coursedialogbox.component.scss'
})
export class CoursedialogboxComponent {


[x: string]: any;

constructor(@Inject(MAT_DIALOG_DATA) public data: any) {}

readonly dialog = inject(MatDialog);

openDialog() {
  const dialogRef = this.dialog.open(DialogContentExample);

  dialogRef.afterClosed().subscribe(result => {
    console.log(`Dialog result: ${result}`);
  });
}

}
