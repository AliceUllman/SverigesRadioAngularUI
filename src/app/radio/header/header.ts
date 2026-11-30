import { Component } from '@angular/core';
import { Searchbar } from '../../searchbar/searchbar';

@Component({
  imports: [Searchbar],
  selector: 'app-header',
  styleUrl: './header.css',
  templateUrl: './header.html',
})
export class Header {}
