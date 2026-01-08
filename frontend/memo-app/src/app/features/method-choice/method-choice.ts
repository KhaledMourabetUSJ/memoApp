import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-method-choice',
  imports: [],
  templateUrl: './method-choice.html',
  styleUrl: './method-choice.css',
})
export class MethodChoice {
  constructor(private router: Router) {};
  goTo(category: string) {
    this.router.navigate(['/methods', category]);
  }
}
