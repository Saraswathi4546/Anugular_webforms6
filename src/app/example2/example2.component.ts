import { Component, OnInit } from '@angular/core';
import { Observable } from 'rxjs';

@Component({
  selector: 'app-example2',
  templateUrl: './example2.component.html',
  styleUrls: ['./example2.component.css']
})
export class Example2Component implements OnInit {

  constructor() { }

  ngOnInit(): void {
  }

data:any;
err:any;

obj=new Observable((observer)=>
{
  observer.next(12);
  observer.next(245);
  observer.error("Error Message");
})

test()
{
  this.obj.subscribe(
    data=>{this.data=data},
    err=>{this.err=err}
  )}
}
