export type Category = 'Antipasti' | 'Pasta' | 'Secondi'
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
  { id: 'antipasti-1', title: 'Burrata & heirloom tomato', category: 'Antipasti', description: 'Creamy burrata, ripe tomatoes, basil, and toasted sourdough.' },
  { id: 'pasta-1', title: 'Pappardelle al ragù', category: 'Pasta', description: 'Silky ribbons of pasta with a slow-braised ragù and Parmigiano.' },
  { id: 'secondi-1', title: 'Lemon-herb branzino', category: 'Secondi', description: 'Roasted branzino with lemon, fresh herbs, and seasonal vegetables.' },
]

export const services = [
  { number: '01', title: 'Italian private dining', description: 'A relaxed, Italian-inspired meal made for your table.' },
  { number: '02', title: 'Family-style celebrations', description: 'Generous dishes and warm hospitality for the moments that matter.' },
  { number: '03', title: 'Seasonal Italian menus', description: 'A thoughtful menu shaped around the season and your occasion.' },
]
