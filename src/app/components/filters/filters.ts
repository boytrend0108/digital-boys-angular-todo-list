import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';

@Component({
  selector: 'app-filters',
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './filters.html',
  styleUrl: './filters.scss',
})
export class Filters {}
