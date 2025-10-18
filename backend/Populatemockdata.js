const { initializeApp } = require("firebase/app");
const { getFirestore, collection, setDoc, doc } = require("firebase/firestore");
const { faker } = require("@faker-js/faker");

// Firebase config
const firebaseConfig = {
  apiKey: "AIzaSyCMOpPs7fhBdVwjgDTIZ1ypAW-IBZu1_4g",
  authDomain: "laindain-bf3d3.firebaseapp.com",
  projectId: "laindain-bf3d3",
  storageBucket: "laindain-bf3d3.firebasestorage.app",
  messagingSenderId: "323771431019",
  appId: "1:323771431019:web:fa978f6936373fa3bc592e",
  measurementId: "G-TY32VS34VZ"
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

const indianFirstNames = [
  "Aarav","Vivaan","Aditya","Vihaan","Arjun","Sai","Reyansh","Ayaan",
  "Krishna","Ishaan","Dhruv","Anaya","Siya","Pari","Aadhya","Avni","Myra",
  "Anika","Ira","Aarohi"
];
const indianLastNames = [
  "Sharma", "Verma", "Singh", "Meena", "Patel", "Gupta", "Kumar", "Jain",
  "Saxena", "Mehra", "Agarwal", "Joshi", "Bisht", "Choudhary", "Yadav"
];

async function generateMockUsers(num = 20) {
  let mockUsers = [];
  for (let i = 0; i < num; i++) {
    const firstName = faker.helpers.arrayElement(indianFirstNames);
    const lastName = faker.helpers.arrayElement(indianLastNames);
    const email = `${firstName.toLowerCase()}.${lastName.toLowerCase()}@jietjodhpur.ac.in`;

    mockUsers.push({
      id: `user_${i + 1}`,
      name: `${firstName} ${lastName}`,
      email,
      department: faker.helpers.arrayElement(['CSE', 'ECE', 'ME']),
      year: faker.helpers.arrayElement(['1st', '2nd', '3rd', '4th']),
    });
  }
  return mockUsers;
}

const collegeCategories = [
  'Books', 'Stationery', 'Electronics', 'Furniture', 'Clothing', 'Sports Equipment'
];
const collegeItems = [
  { title: 'Textbook', image: 'book.jpg' },
  { title: 'Notebook', image: 'book.jpg' },
  { title: 'Pen Set', image: 'book.jpg' },
  { title: 'Calculator', image: 'calculator.jpg' },
  { title: 'Laptop', image: 'Laptop.jpg' },
  { title: 'Desk Chair', image: 'chair.jpg' },
  { title: 'Backpack', image: 'bag.jpg' },
  { title: 'T-Shirt', image: 'shirt.jpg' },
  { title: 'Sports Shoes', image: 'shoes.jpg' },
  { title: 'Water Bottle', image: 'bottle.jpg' }
];

async function generateCollegePosts(users, num = 50) {
  let mockPosts = [];
  for (let i = 0; i < num; i++) {
    const item = faker.helpers.arrayElement(collegeItems);
    mockPosts.push({
      id: `post_${i + 1}`,
      title: `${item.title} for sale`,
      // description hata diya
      price: faker.number.int({ min: 50, max: 2000 }),
      category: faker.helpers.arrayElement(collegeCategories),
      owner_id: faker.helpers.arrayElement(users).id,
      rental_count: faker.number.int({ min: 0, max: 100 }),
      timestamp: faker.date.past(),
      image: item.image, // yahan se image matching hoga
    });
  }
  return mockPosts;
}

async function populateMockData() {
  try {
    const users = await generateMockUsers(20);
    for (const user of users) {
      await setDoc(doc(db, "users", user.id), user);
      console.log("User added:", user.id, user.name, user.email);
    }

    const posts = await generateCollegePosts(users, 50);
    for (const post of posts) {
      await setDoc(doc(db, "posts", post.id), post);
      console.log("College post added:", post.id, post.title, post.image);
    }

    console.log("Mock data population complete!");
  } catch (error) {
    console.error("Error populating mock data:", error);
  }
}

populateMockData();
