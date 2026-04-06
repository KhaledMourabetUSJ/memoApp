import { Component, signal } from '@angular/core';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

interface MemoryPlace {
  location: string;
  items: string[];
}

@Component({
  selector: 'app-memory-palace',
  imports: [CommonModule, FormsModule],
  templateUrl: './memory-palace.html',
  styleUrl: './memory-palace.css',
})
export class MemoryPalace {
  stage = signal<'setup' | 'practice' | 'recall'>('setup');
  palace = signal<MemoryPlace>({ location: '', items: [] });
  itemInput = signal('');
  locationInput = signal('');
  recalledItems = signal<string[]>([]);
  score = signal(0);
  totalItems = signal(0);

  constructor(private router: Router) {}

  setupPalace() {
    if (this.locationInput().trim()) {
      this.palace.set({
        location: this.locationInput(),
        items: []
      });
      this.locationInput.set('');
      this.stage.set('practice');
    }
  }

  addItem() {
    if (this.itemInput().trim()) {
      const currentPalace = this.palace();
      currentPalace.items.push(this.itemInput());
      this.palace.set({ ...currentPalace });
      this.itemInput.set('');
    }
  }

  removeItem(index: number) {
    const currentPalace = this.palace();
    currentPalace.items.splice(index, 1);
    this.palace.set({ ...currentPalace });
  }

  startRecall() {
    this.totalItems.set(this.palace().items.length);
    this.recalledItems.set([]);
    this.score.set(0);
    this.stage.set('recall');
  }

  recordRecall(item: string) {
    if (item.trim()) {
      this.recalledItems().push(item);
      const originalItems = this.palace().items;
      if (originalItems.includes(item)) {
        this.score.update(s => s + 1);
      }
    }
  }

  finishRecall() {
    // Results are shown, can navigate back
  }

  goHome() {
    this.router.navigate(['/']);
  }

  restart() {
    this.stage.set('setup');
    this.palace.set({ location: '', items: [] });
    this.recalledItems.set([]);
    this.score.set(0);
    this.totalItems.set(0);
  }
}
