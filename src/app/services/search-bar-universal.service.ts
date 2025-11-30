import { Injectable } from '@angular/core';
import { SEARCHABLE_PAGES } from '../model/search-data';

@Injectable({
  providedIn: 'root'
})
export class SearchBarUniversalService {

  constructor() { }
  search(query: string) {
    const lowerQuery = query.toLowerCase();

    return SEARCHABLE_PAGES.filter(page =>
      page.title.toLowerCase().includes(lowerQuery) ||
      page.keywords.some(keyword => keyword.toLowerCase().includes(lowerQuery))
    );
  }
}
