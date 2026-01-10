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
    constructor(private route: ActivatedRoute) {
    const category = this.route.snapshot.paramMap.get('category');

    if (category) {
      this.methods = METHODS.filter(
        method => method.category === category
      );
    }
}
}