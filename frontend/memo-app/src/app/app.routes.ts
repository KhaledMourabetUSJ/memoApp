import { Routes } from '@angular/router';
import { MethodChoice } from './features/method-choice/method-choice';
import { MethodList } from './features/method-list/method-list';

export const routes: Routes = [
    { path: '', component: MethodChoice },
    { path: 'methods/:category', component: MethodList }
];
