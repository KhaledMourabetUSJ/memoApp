import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { CATEGORIES } from '../../data/categories.data';

@Component({
  selector: 'app-method-choice',
  imports: [],
  templateUrl: './method-choice.html',
  styleUrl: './method-choice.css',
})

export class MethodChoice {

  categories = CATEGORIES;
  
  constructor(private router: Router) {}

  goTo(category: string) {
    this.router.navigate(['/methods', category]);
  }

  goHome() {
    this.router.navigate(['/']);
  }
}
