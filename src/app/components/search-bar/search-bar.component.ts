import { Component } from '@angular/core';
import { SearchBarUniversalService } from '../../services/search-bar-universal.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-search-bar',
  standalone: false,
  templateUrl: './search-bar.component.html',
  styleUrl: './search-bar.component.scss'
})
export class SearchBarComponent {
  query = '';
  results: any[] = [];

  constructor(private searchService: SearchBarUniversalService, private router: Router) {}

  onSearch() {
    this.results = this.query ? this.searchService.search(this.query) : [];
  }

  navigateTo(path: string) {
    this.router.navigate([path]);
    this.query = '';
    this.results = [];
  }

}
