import { Component } from '@angular/core';
import { Myservice } from '../myservice';


@Component({
  selector: 'app-new-cmp',
  standalone: true,
  imports: [],
  templateUrl: './new-cmp.component.html',
  styleUrl: './new-cmp.component.css'
})
export class NewCmpComponent {
  todaydate: any;
  newcomponent = 'Entered in new component!';

  constructor(private myservice: Myservice) {
    this.todaydate = this.myservice.showTodayDate();
  }
}
