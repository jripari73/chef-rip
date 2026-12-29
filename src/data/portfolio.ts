export type Category = 'Appetizers' | 'Mains'
export type Dish = {
  id: string
  title: string
  category: Category
  description: string
  image?: string
}

// Add image paths from public/ when your photos are ready (for example, "/photos/hero.jpg").
export const featuredImage: string | undefined = undefined

// Replace the sample entries and add image paths from public/ when your photos are ready.
export const dishes: Dish[] = [
  { id: 'appetizer-1', title: 'Your appetizer here', category: 'Appetizers', description: 'Add a description of your creation here.' },
  { id: 'main-1', title: 'Your signature main', category: 'Mains', description: 'Add a description of your creation here.' },
  { id: 'main-2', title: 'Another favorite', category: 'Mains', description: 'Add a description of your creation here.' },
]

export const services = [
  { number: '01', title: 'Private dining', description: 'An intimate meal, thoughtfully prepared for your table.' },
  { number: '02', title: 'Special occasions', description: 'Food to bring people together for the moments that matter.' },
  { number: '03', title: 'Custom experiences', description: 'A culinary experience shaped around your occasion.' },
]
