import { Component, ViewChild } from '@angular/core';
import { NgForm } from '@angular/forms';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent {
  title = 'task-job-application-2';
@ViewChild('jobformapp') jobformapp!:NgForm



experienceArr = [
  "Fresher",
  "0-1 Months",
  "1-3 Months",
  "3-6 Months",
  "6-9 Months",
  "9-12 Months",
  "0-1 Year",
  "Internship Experience",
  "Trainee Experience",
  "Entry Level Experience"
];

skillsArr = [
  "HTML",
  "CSS",
  "JavaScript",
  "TypeScript",
  "Angular"
];

  onsubmit(){
   if(this.jobformapp.invalid){
    console.log(this.jobformapp.control.markAllAsTouched);
    this.jobformapp.control.markAllAsTouched();

    
   }else{
    this.jobformapp.reset()
   }
  }
}
