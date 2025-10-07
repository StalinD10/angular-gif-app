import {Component, inject, signal} from '@angular/core';
import {GiftList} from '../../components/gift-list/gift-list';
import {GifsService} from '../../services/gifs.service';
import {Gif} from '../../interfaces/gif.interface';

@Component({
  selector: 'search-page',
  imports: [
    GiftList
  ],
  templateUrl: './search-page.html'
})
export default class SearchPage {

  gifService = inject(GifsService);
  gifs = signal<Gif[]>([]);

  onSearch(query: string) {
    this.gifService.searchGifs(query).subscribe((res) => {
      this.gifs.set(res)
    });
  }
}
