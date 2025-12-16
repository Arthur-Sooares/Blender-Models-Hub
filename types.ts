export interface Model {
  id: string;
  title: string;
  description: string;
  imageUrl: string;
  fileSize: string;
  author: string;
  dateAdded: string;
  category: 'Structural' | 'Architectural' | 'Interior' | 'Landscape';
}

export interface NavItem {
  label: string;
  href: string;
}