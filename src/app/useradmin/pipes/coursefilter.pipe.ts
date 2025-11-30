import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'coursefilter',
  standalone: false
})
export class CoursefilterPipe implements PipeTransform {

  transform(value: any, args?: any): unknown {
    if(!args){
      return value;

    }
    if(!value){
      return null;

    }
     args = args.toLocaleString();
   return value.filter((item:any)=>
    {
    return JSON.stringify(item).toLocaleLowerCase().includes(args);
    } );
  }

}
