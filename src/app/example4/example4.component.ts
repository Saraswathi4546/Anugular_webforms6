import { Component, OnInit } from '@angular/core';
import { Observable } from 'rxjs';

@Component({
  selector: 'app-example4',
  templateUrl: './example4.component.html',
  styleUrls: ['./example4.component.css']
})
export class Example4Component implements OnInit {

  constructor() { }

  ngOnInit(): void {
  }

  data:any;
    err:any;
    end:any;
  
    obj =new Observable((listner)=>{
      listner.next(25);
      listner.next(20);
      setTimeout(()=> listner.next(3),1000);
      setTimeout(()=> listner.next(4),1000);
      setTimeout(()=> listner.next(5),1000);
      setTimeout(()=> listner.error("Error"),1000);
      setTimeout(()=> listner.complete(),1000);
    })
  
    subref:any;
  
    test()
    {
      this.subref=this.obj.subscribe(
        data=>{this.data=data},
        err=>{this.err=err},
        ()=>{console.log("completed")}
      )
    }
  
    unsub(){
      this.subref.unsubscribe()
    }

    obj1=new Observable((intimate)=>{
      intimate.next("first");
      setTimeout(()=>{intimate.next("second")},1000);
      intimate.next("third");
      intimate.next("done");
    })
    
    sub2(){
      this.subref=this.obj1.subscribe(
        d=>{this.data=d},
        e=>{this.err=e},
        ()=>console.log("complete"),
      )}
  }
  


