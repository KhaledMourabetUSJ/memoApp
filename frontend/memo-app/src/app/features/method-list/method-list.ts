import { Component } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { METHODS } from '../../data/methods.data';
import { Method } from '../../data/methods.model';

@Component({
  selector: 'app-method-list',
  imports: [],
  templateUrl: './method-list.html',
  styleUrl: './method-list.css',
})
export class MethodList {
  methods: Method[] = [];
  category: string = '';

  constructor(private route: ActivatedRoute, private router: Router) {
    const category = this.route.snapshot.paramMap.get('category');

    if (category) {
      this.category = category;
      this.methods = METHODS.filter(
        method => method.category === category
      );
    }
  }

  selectMethod(methodId: string) {
    if (methodId === 'memory-palace') {
      this.router.navigate(['/method', methodId]);
    }
  }

  canOpenMethod(methodId: string) {
    return methodId === 'memory-palace';
  }

  goBack() {
    this.router.navigate(['/categories']);
  }

  goHome() {
    this.router.navigate(['/']);
  }
}