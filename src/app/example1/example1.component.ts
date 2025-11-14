import { Component, OnInit } from '@angular/core';
import { Observable } from 'rxjs';

@Component({
  selector: 'app-example1',
  templateUrl: './example1.component.html',
  styleUrls: ['./example1.component.css']
})
export class Example1Component implements OnInit {

  constructor() { }

  ngOnInit(): void {
  }

}

//============ writing statements outside the class ================

let obj=new Observable((observer)=>
{
  observer.next(101);
  observer.next(80);
  observer.error("Runtime error");  
});

obj.subscribe(
  (data)=>{console.log(data)},
  (err)=>{console.log(err)}
)


