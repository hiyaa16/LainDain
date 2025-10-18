import { faker } from '@faker-js/faker';

export const mockUsers = Array.from({ length: 50 }).map((_, i) => ({
  id: `user_${i+1}`,
  name: faker.person.fullName(),
  email: faker.internet.email(),
  department: faker.helpers.arrayElement(['CSE','ECE','ME']),
  year: faker.helpers.arrayElement(['1st','2nd','3rd','4th'])
}));
