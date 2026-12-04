export const categories = ['All', 'Starters', 'Main Courses', 'Pasta', 'Seafood', 'Desserts', 'Beverages'] as const
export type Category = typeof categories[number]
export type Dish = { id: string; name: string; category: Exclude<Category, 'All'>; price: number; description: string; ingredients: string; allergens: string; vegetarian?: boolean; photo?: string; alt?: string }
