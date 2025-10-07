import {Gif} from '../interfaces/gif.interface';

export class GifMapper{

  static mapGiphytItemToGif(item:any):Gif{
    return {
      id: item.id,
      title: item.title,
      url: item.images.original.url,
    }
  }

  static mapGiphytItemToGifArray(items:any):Gif[]{
    return items.map(this.mapGiphytItemToGif);
  }
}
