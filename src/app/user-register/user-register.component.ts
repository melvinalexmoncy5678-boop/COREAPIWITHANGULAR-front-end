import { Component } from '@angular/core';
import { MyServiceService } from '../my-service.service';
import { FormsModule } from '@angular/forms';
@Component({
  selector: 'app-user-register',
  standalone:true,
  imports: [FormsModule],
  templateUrl: './user-register.component.html',
  styleUrl: './user-register.component.css'
})
export class UserRegisterComponent {
userData = { name: '', age: 0, addr: '', email: '', uname: '', password: '' };
  selectedFile: File | null = null;
  RegResponse: string = '';

  constructor(public rest: MyServiceService) {}

  ngOnInit(): void {
  }

  adduserdata(): void {
    if (this.selectedFile) {
      this.rest.createUser(this.userData, this.selectedFile)
        .subscribe(response => {
          this.RegResponse = response.message;
        });
    }
  }

  onFileSelected(event: any): void {
    this.selectedFile = event.target.files[0];
  }
}
