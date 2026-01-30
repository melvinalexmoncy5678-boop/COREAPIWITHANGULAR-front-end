import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface Usertab {
  UserId: number;
  Name: string;
  Age: number;
  Address: string;
  Email: string;
  Photo: string;
  Username: string;
  Password: string;
}

const apiUrl = 'http://localhost:5131/UserManagement/';
@Injectable({
  providedIn: 'root'
})




export class MyServiceService {

  constructor(private http: HttpClient) { }

  createUser(user: any, file: File): Observable<any> {
    const url = apiUrl + 'inserttab';

    const formData: FormData = new FormData(); //fromform
    //properties in the class UserCreateDTO(key)
    formData.append('name', user.name);
    formData.append('age', user.age.toString());
    formData.append('addr', user.addr);
    formData.append('email', user.email);
    formData.append('uname', user.uname);
    formData.append('password', user.password);

    // Append image file
    if (file) {
      formData.append('path', file);
    }

    return this.http.post(url, formData);
  }
}
