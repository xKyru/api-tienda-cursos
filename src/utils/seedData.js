import mongoose from 'mongoose';
import dotenv from 'dotenv';
import Category from '../models/Category.js';
import Product from '../models/Product.js';
import User from '../models/User.js';

dotenv.config();

const categories = [
  {
    name: 'Web Development',
    description: 'Learn to build modern websites and web applications'
  },
  {
    name: 'Data Science',
    description: 'Master data analysis, visualization and machine learning'
  },
  {
    name: 'Mobile Development',
    description: 'Create apps for iOS and Android platforms'
  },
  {
    name: 'Programming Languages',
    description: 'Deep dive into specific programming languages'
  },
  {
    name: 'Game Development',
    description: 'Learn to create engaging games'
  }
];

const products = [
  {
    title: 'Complete React Developer Course',
    description: 'Learn React from scratch and build real-world applications',
    price: 49.99,
    instructor: 'John Doe',
    duration: 25,
    level: 'intermediate',
    students: 1250,
    rating: 4.7
  },
  {
    title: 'Python for Data Science',
    description: 'Master Python for data analysis and visualization',
    price: 59.99,
    instructor: 'Jane Smith',
    duration: 30,
    level: 'beginner',
    students: 980,
    rating: 4.8
  },
  {
    title: 'iOS Development with Swift',
    description: 'Build iOS apps using Swift and Xcode',
    price: 69.99,
    instructor: 'Mike Johnson',
    duration: 35,
    level: 'intermediate',
    students: 750,
    rating: 4.6
  },
  {
    title: 'Advanced JavaScript Concepts',
    description: 'Deep dive into advanced JavaScript patterns and practices',
    price: 39.99,
    instructor: 'Sarah Wilson',
    duration: 15,
    level: 'advanced',
    students: 620,
    rating: 4.9
  },
  {
    title: 'Unity Game Development',
    description: 'Create games with Unity game engine',
    price: 79.99,
    instructor: 'David Brown',
    duration: 40,
    level: 'intermediate',
    students: 890,
    rating: 4.5
  },
  {
    title: 'Node.js Backend Mastery',
    description: 'Build scalable backend applications with Node.js',
    price: 54.99,
    instructor: 'Emily Chen',
    duration: 28,
    level: 'intermediate',
    students: 1100,
    rating: 4.7
  },
  {
    title: 'Vue.js Complete Guide',
    description: 'Learn Vue.js framework from basics to advanced',
    price: 44.99,
    instructor: 'Alex Turner',
    duration: 22,
    level: 'beginner',
    students: 850,
    rating: 4.6
  },
  {
    title: 'Machine Learning Fundamentals',
    description: 'Introduction to machine learning algorithms and techniques',
    price: 64.99,
    instructor: 'Robert Davis',
    duration: 32,
    level: 'intermediate',
    students: 720,
    rating: 4.8
  },
  {
    title: 'Flutter Mobile Development',
    description: 'Build cross-platform mobile apps with Flutter',
    price: 59.99,
    instructor: 'Lisa Garcia',
    duration: 26,
    level: 'beginner',
    students: 680,
    rating: 4.5
  },
  {
    title: 'Full Stack Web Development',
    description: 'Complete guide to full stack development with MERN stack',
    price: 89.99,
    instructor: 'Kevin Martinez',
    duration: 45,
    level: 'advanced',
    students: 950,
    rating: 4.9
  }
];

const users = [
  {
    name: 'Admin User',
    email: 'admin@example.com',
    password: 'password123',
    role: 'admin'
  },
  {
    name: 'John Doe',
    email: 'john@example.com',
    password: 'password123',
    role: 'customer'
  },
  {
    name: 'Jane Smith',
    email: 'jane@example.com',
    password: 'password123',
    role: 'customer'
  }
];

const seedDatabase = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('Connected to MongoDB');
    
    // Clear existing data
    await Category.deleteMany();
    await Product.deleteMany();
    await User.deleteMany();
    
    console.log('Database cleared');
    
    // Insert categories
    const createdCategories = await Category.insertMany(categories);
    console.log('Categories seeded');
    
    // Map category names to IDs
    const categoryMap = {};
    createdCategories.forEach(category => {
      categoryMap[category.name] = category._id;
    });
    
    // Assign categories to products
    const productsWithCategories = products.map((product, index) => {
      let categoryName;
      
      if (index < 2) categoryName = 'Web Development';
      else if (index < 4) categoryName = 'Data Science';
      else if (index < 6) categoryName = 'Mobile Development';
      else if (index < 8) categoryName = 'Programming Languages';
      else categoryName = 'Game Development';
      
      return {
        ...product,
        category: categoryMap[categoryName]
      };
    });
    
    // Insert products
    await Product.insertMany(productsWithCategories);
    console.log('Products seeded');
    
    // Insert users
    await User.insertMany(users);
    console.log('Users seeded');
    
    console.log('Database seeded successfully');
    process.exit(0);
  } catch (error) {
    console.error('Error seeding database:', error);
    process.exit(1);
  }
};

seedDatabase();