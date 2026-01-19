import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Myservice } from './myservice';
import { DatePipe } from '@angular/common';


@Component({
  selector: 'app-root',
  imports: [RouterOutlet, DatePipe],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('angular-services-demo');

  todaydate;
  constructor(private myservice:Myservice) {
    this.todaydate = this.myservice.showTodayDate()
  }
}
