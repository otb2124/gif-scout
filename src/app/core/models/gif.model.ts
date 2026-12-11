export interface Gif {
  id: string;
  title: string;
  author: string;
  createdAt: string;
  previewUrl: string;
  url: string;
  width: number;
  height: number;
  size: number; // bytes
}

// Only the GIPHY fields
export interface GiphyGif {
  id: string;
  title: string;
  username: string;
  import_datetime: string;
  user?: { display_name: string };
  images: {
    original: { url: string; width: string; height: string; size: string };
    fixed_width: { url: string };
  };
}