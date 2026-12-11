import { Gif, GiphyGif } from '../core/models/gif.model';

export const gifMock: Gif = {
  id: 'abc',
  title: 'Happy cat',
  author: 'Cat Fan',
  createdAt: '2026-01-15 12:00:00',
  previewUrl: 'data:image/gif;base64,R0lGODlhAQABAAAAACw=',
  url: 'data:image/gif;base64,R0lGODlhAQABAAAAACw=#full',
  width: 480,
  height: 270,
  size: 2048,
};

export const giphyGifMock: GiphyGif = {
  id: 'abc',
  title: 'Happy cat',
  username: 'catfan',
  import_datetime: gifMock.createdAt,
  user: { display_name: 'Cat Fan' },
  images: {
    original: { url: gifMock.url, width: '480', height: '270', size: '2048' },
    fixed_width: { url: gifMock.previewUrl },
  },
};
