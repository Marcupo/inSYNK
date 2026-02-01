export type LocalizedContent = Record<string, string>;

export interface Member {
  name: string;
  instagram: string;
  joined?: string;
  style?: LocalizedContent;
  image: string;
}

export interface EventEntry {
  title: string;
  date: string;
  time?: string;
  location: string;
  description: LocalizedContent;
  link?: string;
  image: string;
  type: string;
  type2?: string;
  passed: boolean;
  _rawDate?: string;
}
