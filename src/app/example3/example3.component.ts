import { Component, OnInit } from '@angular/core';
import { Observable } from 'rxjs';

@Component({
  selector: 'app-example3',
  templateUrl: './example3.component.html',
  styleUrls: ['./example3.component.css']
})
export class Example3Component implements OnInit {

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
}
