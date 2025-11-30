import { Component } from '@angular/core';
import { ToastrService } from 'ngx-toastr';
import { JobService } from '../../useradmin/services/job.service';
import { Observable, Observer } from 'rxjs';

export interface ExampleTab {
  label: string;
  content: string;
}
@Component({
  selector: 'app-jobs',
  standalone: false,
  templateUrl: './jobs.component.html',
  styleUrl: './jobs.component.scss'
})
export class JobsComponent {
  asyncTabs: Observable<ExampleTab[]>;
  applyjob:boolean =true;
  selectedJobs: any[] = [];
  selectedJob: any = null;
  userMessage: string = '';
  showFiller = false;
chatMessages: { sender: string; message: string }[] = [];
  showChat: boolean = false;

  jobList = [
    {
      title: 'Hiring For Blended Process ',
      company: 'Startek',
      reviews: 3.1,
      logo: 'assets/startek-logo.png',
      experience: '0 - 3',
      salary: '2 - 2.25 Lacs P.A.',
      location: 'Remote',
      hiringOffice: 'Lucknow',
    },
    {
      title: 'Blended Process - Remote',
      company: 'Tech Mahindra',
      reviews: 4.0,
      logo: 'assets/techmahindra-logo.png',
      experience: '1 - 4',
      salary: '2.5 - 3 Lacs P.A.',
      location: 'Remote',
      hiringOffice: 'Pune',
    },
    {
      title: 'Customer Support WFH',
      company: 'Wipro',
      reviews: 4.2,
      logo: 'assets/wipro-logo.png',
      experience: '0 - 2',
      salary: '2.2 - 2.6 Lacs P.A.',
      location: 'Remote',
      hiringOffice: 'Bangalore',
    },
    {
      title: 'Voice Process Executive',
      company: 'Concentrix',
      reviews: 3.8,
      logo: 'assets/concentrix-logo.png',
      experience: '0 - 1',
      salary: '1.8 - 2.2 Lacs P.A.',
      location: 'Remote',
      hiringOffice: 'Noida',
    },
  ];
  constructor() {
    this.asyncTabs = new Observable((observer: Observer<ExampleTab[]>) => {
          setTimeout(() => {
            observer.next([
              {label: 'Profile (24)', content: 'Content 1'},
              {label: 'You might like (75)', content: 'Content 2'},
              {label: 'Preferences (0)', content: 'Content 3'},
            ]);
          }, 1000);
        });
  }



applyForJob(): void {
  // this.selectedJob = job;
  this.showChat = true;



}


toggleSelection(job: any, isChecked: boolean) {
  if (isChecked) {
    this.applyjob=false;
    this.selectedJobs.push(job);
    // console.log(this.selectedJobs);

  } else {
    this.selectedJobs = this.selectedJobs.filter(j => j !== job);
    if(this.selectedJobs.length>0){
      this.applyjob=false;

    }else{
      this.applyjob=true;
    }

  }
}

sendMessage(): void {
  if (this.userMessage.trim()) {
    this.chatMessages.push({ sender: 'You', message: this.userMessage });
    this.autoReply(this.userMessage);
    this.userMessage = '';
  }
}

autoReply(userInput: string): void {

  const reply = `Thanks for your message about "${userInput}". Our team will reach out soon.`;
  setTimeout(() => {
    this.chatMessages.push({ sender: 'Agent', message: reply });
  }, 1000);
}

clearchat(){
  this.userMessage=" ";
  this.chatMessages.pop();
  this.chatMessages.splice(0)
  this.showChat = false;

}

}
