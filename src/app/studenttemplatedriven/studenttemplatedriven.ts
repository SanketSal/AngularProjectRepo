import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { email } from '@angular/forms/signals';

@Component({
  selector: 'app-studenttemplatedriven',
  imports: [FormsModule,CommonModule],
  templateUrl: './studenttemplatedriven.html',
  styleUrl: './studenttemplatedriven.css',
})
export class Studenttemplatedriven {
  courses = ['Angular','Spring','Python','Core Java','CPP'];
  enquiry = {
    name : '',
    email : '',
    phone : '',
    course : '',
    message : ''
  };

  onSubmit(form:any){
    if (form.valid){
      console.log('Form Submitted',this.enquiry);
      alert('Enquiry Submitted Successfully');
      form.reset();
    }
  }
}
