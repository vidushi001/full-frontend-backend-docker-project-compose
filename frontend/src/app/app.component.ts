import { Component,OnInit } from '@angular/core';
import { AppServiceService } from './app-service.service';
@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent implements OnInit{
  constructor (private readonly appServiceService:AppServiceService){}
  title = 'frontend';
  Userdata:any=[{name:"hello"}];
  ngOnInit():void {
    this.showUser();
  }

  addUser(username:string){
    console.log(username)
    let data = {name:username}
    this.appServiceService.saveUsers(data).subscribe({
      next: (res) => {
        console.log(res);
        this.showUser();
      },
      error: (err) => {
        console.log(err);
      }
    });
  }
  
  showUser(){
    this.appServiceService.getUsers().subscribe((data:any)=>{
      console.log(data)
      this.Userdata = data;
    })
  }
}
