export const mockPosts = Array.from({ length: 200 }).map((_, i) => ({
  id: `post_${i+1}`,
  title: faker.commerce.productName(),
  description: faker.commerce.productDescription(),
  category: faker.helpers.arrayElement(['electronics','books','accessories']),
  price: faker.number.int({ min:50, max:500 }),
  owner_id: faker.helpers.arrayElement(mockUsers).id,
  rental_count: faker.number.int({ min:0, max:30 }),
  timestamp: faker.date.past()
}));
