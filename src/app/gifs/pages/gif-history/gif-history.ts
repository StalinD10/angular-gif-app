import {Component, computed, inject} from '@angular/core';
import {toSignal} from '@angular/core/rxjs-interop';
import {ActivatedRoute} from '@angular/router';
import {map} from 'rxjs';
import {GifsService} from '../../services/gifs.service';
import {GiftList} from '../../components/gift-list/gift-list';

@Component({
  selector: 'gif-history',
  imports: [
    GiftList
  ],
  templateUrl: './gif-history.html',
})
export default class GifHistory {

  gifService = inject(GifsService);

  query = toSignal(
    inject(ActivatedRoute).params.pipe(map(params => params['query']))
  );

  gifsByKey = computed(() => this.gifService.getHistoyGifs(this.query()));

}
