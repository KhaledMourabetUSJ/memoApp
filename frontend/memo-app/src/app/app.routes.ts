import { Routes } from '@angular/router';
import { Home } from './features/home/home';
import { MethodChoice } from './features/method-choice/method-choice';
import { MethodList } from './features/method-list/method-list';
import { MemoryPalace } from './features/memory-palace/memory-palace';

export const routes: Routes = [
    { path: '', component: Home },
    { path: 'categories', component: MethodChoice },
    { path: 'methods/:category', component: MethodList },
    { path: 'method/:id', component: MemoryPalace }
];
