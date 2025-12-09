require('dotenv').config();
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const User = require('./models/User');
const Book = require('./models/Book');

const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/library_management_db';

const connectDB = async () => {
  try {
    await mongoose.connect(MONGODB_URI);
    console.log('MongoDB Connected for seeding...');
  } catch (error) {
    console.error('MongoDB connection error:', error);
    process.exit(1);
  }
};

// Sample books data with variety across genres
const books = [
  // Fiction
  {
    title: "To Kill a Mockingbird",
    author: "Harper Lee",
    isbn: "978-0-06-112008-4",
    publisher: "J. B. Lippincott & Co.",
    publicationDate: new Date("1960-07-11"),
    category: "Fiction",
    description: "A gripping tale of racial injustice and childhood innocence in the American South.",
    totalCopies: 5,
    availableCopies: 5,
    language: "English",
    pages: 324,
    coverImage: "https://covers.openlibrary.org/b/id/8228691-L.jpg"
  },
  {
    title: "1984",
    author: "George Orwell",
    isbn: "978-0-452-28423-4",
    publisher: "Secker & Warburg",
    publicationDate: new Date("1949-06-08"),
    category: "Fiction",
    description: "A dystopian social science fiction novel and cautionary tale about the dangers of totalitarianism.",
    totalCopies: 4,
    availableCopies: 4,
    language: "English",
    pages: 328,
    coverImage: "https://covers.openlibrary.org/b/id/7222246-L.jpg"
  },
  {
    title: "Pride and Prejudice",
    author: "Jane Austen",
    isbn: "978-0-14-143951-8",
    publisher: "T. Egerton",
    publicationDate: new Date("1813-01-28"),
    category: "Fiction",
    description: "A romantic novel of manners that critiques the British landed gentry at the end of the 18th century.",
    totalCopies: 6,
    availableCopies: 6,
    language: "English",
    pages: 432,
    coverImage: "https://covers.openlibrary.org/b/id/8235657-L.jpg"
  },
  {
    title: "The Great Gatsby",
    author: "F. Scott Fitzgerald",
    isbn: "978-0-7432-7356-5",
    publisher: "Charles Scribner's Sons",
    publicationDate: new Date("1925-04-10"),
    category: "Fiction",
    description: "A novel about the American dream, wealth, and the Jazz Age.",
    totalCopies: 5,
    availableCopies: 5,
    language: "English",
    pages: 180,
    coverImage: "https://covers.openlibrary.org/b/id/7222339-L.jpg"
  },
  {
    title: "Harry Potter and the Sorcerer's Stone",
    author: "J.K. Rowling",
    isbn: "978-0-439-70818-8",
    publisher: "Scholastic",
    publicationDate: new Date("1997-06-26"),
    category: "Fiction",
    description: "The first novel in the Harry Potter series about a young wizard's magical adventures.",
    totalCopies: 8,
    availableCopies: 8,
    language: "English",
    pages: 309,
    coverImage: "https://covers.openlibrary.org/b/id/8235555-L.jpg"
  },
  
  // Non-Fiction
  {
    title: "Sapiens: A Brief History of Humankind",
    author: "Yuval Noah Harari",
    isbn: "978-0-06-231609-7",
    publisher: "Harper",
    publicationDate: new Date("2011-01-01"),
    category: "Non-Fiction",
    description: "An exploration of the history and impact of Homo sapiens on the world.",
    totalCopies: 6,
    availableCopies: 6,
    language: "English",
    pages: 443,
    coverImage: "https://covers.openlibrary.org/b/id/8235892-L.jpg"
  },
  {
    title: "Educated",
    author: "Tara Westover",
    isbn: "978-0-399-59050-4",
    publisher: "Random House",
    publicationDate: new Date("2018-02-20"),
    category: "Non-Fiction",
    description: "A memoir about a woman who grows up in a survivalist family and eventually escapes to learn about the wider world through education.",
    totalCopies: 4,
    availableCopies: 4,
    language: "English",
    pages: 334,
    coverImage: "https://covers.openlibrary.org/b/id/8235741-L.jpg"
  },
  {
    title: "Becoming",
    author: "Michelle Obama",
    isbn: "978-1-524-76313-8",
    publisher: "Crown Publishing",
    publicationDate: new Date("2018-11-13"),
    category: "Biography",
    description: "The memoir of former United States First Lady Michelle Obama.",
    totalCopies: 5,
    availableCopies: 5,
    language: "English",
    pages: 448,
    coverImage: "https://covers.openlibrary.org/b/id/8451491-L.jpg"
  },

  // Science & Technology
  {
    title: "A Brief History of Time",
    author: "Stephen Hawking",
    isbn: "978-0-553-38016-3",
    publisher: "Bantam Books",
    publicationDate: new Date("1988-04-01"),
    category: "Science",
    description: "A landmark volume in science writing, explaining complex cosmological concepts for the general reader.",
    totalCopies: 4,
    availableCopies: 4,
    language: "English",
    pages: 256,
    coverImage: "https://covers.openlibrary.org/b/id/8235328-L.jpg"
  },
  {
    title: "The Innovators",
    author: "Walter Isaacson",
    isbn: "978-1-476-70810-7",
    publisher: "Simon & Schuster",
    publicationDate: new Date("2014-10-07"),
    category: "Technology",
    description: "The story of the people who created the computer and the Internet.",
    totalCopies: 3,
    availableCopies: 3,
    language: "English",
    pages: 542,
    coverImage: "https://covers.openlibrary.org/b/id/8235664-L.jpg"
  },
  {
    title: "Clean Code: A Handbook of Agile Software Craftsmanship",
    author: "Robert C. Martin",
    isbn: "978-0-13-235088-4",
    publisher: "Prentice Hall",
    publicationDate: new Date("2008-08-01"),
    category: "Technology",
    description: "A handbook of agile software craftsmanship with best practices for writing clean, maintainable code.",
    totalCopies: 5,
    availableCopies: 5,
    language: "English",
    pages: 464,
    coverImage: "https://covers.openlibrary.org/b/id/6998300-L.jpg"
  },

  // History
  {
    title: "The Diary of a Young Girl",
    author: "Anne Frank",
    isbn: "978-0-553-29698-1",
    publisher: "Contact Publishing",
    publicationDate: new Date("1947-06-25"),
    category: "History",
    description: "The writings from the Dutch-language diary kept by Anne Frank while in hiding for two years during the Nazi occupation.",
    totalCopies: 4,
    availableCopies: 4,
    language: "English",
    pages: 283,
    coverImage: "https://covers.openlibrary.org/b/id/8235442-L.jpg"
  },
  {
    title: "Guns, Germs, and Steel",
    author: "Jared Diamond",
    isbn: "978-0-393-31755-8",
    publisher: "W. W. Norton & Company",
    publicationDate: new Date("1997-03-01"),
    category: "History",
    description: "An examination of human societies and their fates over the last 13,000 years.",
    totalCopies: 3,
    availableCopies: 3,
    language: "English",
    pages: 480,
    coverImage: "https://covers.openlibrary.org/b/id/8235891-L.jpg"
  },

  // More Popular Titles
  {
    title: "The Catcher in the Rye",
    author: "J.D. Salinger",
    isbn: "978-0-316-76948-0",
    publisher: "Little, Brown and Company",
    publicationDate: new Date("1951-07-16"),
    category: "Fiction",
    description: "A story about teenage rebellion and alienation.",
    totalCopies: 4,
    availableCopies: 4,
    language: "English",
    pages: 234,
    coverImage: "https://covers.openlibrary.org/b/id/8235425-L.jpg"
  },
  {
    title: "The Hobbit",
    author: "J.R.R. Tolkien",
    isbn: "978-0-547-92822-7",
    publisher: "George Allen & Unwin",
    publicationDate: new Date("1937-09-21"),
    category: "Fiction",
    description: "A fantasy novel about the adventures of hobbit Bilbo Baggins.",
    totalCopies: 6,
    availableCopies: 6,
    language: "English",
    pages: 310,
    coverImage: "https://covers.openlibrary.org/b/id/8235456-L.jpg"
  },
  {
    title: "Steve Jobs",
    author: "Walter Isaacson",
    isbn: "978-1-451-64853-9",
    publisher: "Simon & Schuster",
    publicationDate: new Date("2011-10-24"),
    category: "Biography",
    description: "The exclusive biography of Steve Jobs, based on more than forty interviews with Jobs.",
    totalCopies: 4,
    availableCopies: 4,
    language: "English",
    pages: 656,
    coverImage: "https://covers.openlibrary.org/b/id/8235773-L.jpg"
  },
  {
    title: "Atomic Habits",
    author: "James Clear",
    isbn: "978-0-7352-1129-2",
    publisher: "Avery",
    publicationDate: new Date("2018-10-16"),
    category: "Non-Fiction",
    description: "An easy and proven way to build good habits and break bad ones.",
    totalCopies: 5,
    availableCopies: 5,
    language: "English",
    pages: 320,
    coverImage: "https://covers.openlibrary.org/b/id/10518563-L.jpg"
  },
  {
    title: "The Power of Habit",
    author: "Charles Duhigg",
    isbn: "978-0-8129-8160-8",
    publisher: "Random House",
    publicationDate: new Date("2012-02-28"),
    category: "Non-Fiction",
    description: "Explores the science behind habit creation and reformation.",
    totalCopies: 4,
    availableCopies: 4,
    language: "English",
    pages: 371,
    coverImage: "https://covers.openlibrary.org/b/id/8235668-L.jpg"
  },
  {
    title: "Thinking, Fast and Slow",
    author: "Daniel Kahneman",
    isbn: "978-0-374-27563-1",
    publisher: "Farrar, Straus and Giroux",
    publicationDate: new Date("2011-10-25"),
    category: "Non-Fiction",
    description: "Explores the two systems that drive the way we think and make choices.",
    totalCopies: 3,
    availableCopies: 3,
    language: "English",
    pages: 499,
    coverImage: "https://covers.openlibrary.org/b/id/8235782-L.jpg"
  },
  {
    title: "The Lean Startup",
    author: "Eric Ries",
    isbn: "978-0-307-88789-4",
    publisher: "Crown Business",
    publicationDate: new Date("2011-09-13"),
    category: "Technology",
    description: "How today's entrepreneurs use continuous innovation to create radically successful businesses.",
    totalCopies: 4,
    availableCopies: 4,
    language: "English",
    pages: 336,
    coverImage: "https://covers.openlibrary.org/b/id/8235890-L.jpg"
  }
];

// Admin user with special privileges
const adminUser = {
  firstName: "Admin",
  lastName: "User",
  email: "admin@libraryhub.com",
  password: "Admin@123",
  phone: "+1-555-0100",
  address: {
    street: "123 Library Street",
    city: "New York",
    postalCode: "10001",
    country: "USA"
  },
  role: "admin",
  memberId: "LIB-ADMIN-001",
  membershipDate: new Date("2020-01-01"),
  isActive: true
};

// Additional test users
const testUsers = [
  {
    firstName: "John",
    lastName: "Doe",
    email: "user@test.com",
    password: "user123",
    phone: "+1-555-0101",
    role: "user",
    memberId: "LIB-USER-001",
    isActive: true
  },
  {
    firstName: "Jane",
    lastName: "Smith",
    email: "librarian@test.com",
    password: "librarian123",
    phone: "+1-555-0102",
    role: "librarian",
    memberId: "LIB-LIB-001",
    isActive: true
  }
];

const seedDatabase = async () => {
  try {
    await connectDB();

    // Clear existing data
    console.log('Clearing existing data...');
    await User.deleteMany({});
    await Book.deleteMany({});
    console.log('Existing data cleared.');

    // Hash passwords for users
    console.log('Creating admin user...');
    const hashedAdminPassword = await bcrypt.hash(adminUser.password, 10);
    const admin = await User.create({
      ...adminUser,
      password: hashedAdminPassword
    });
    console.log(`Admin created: ${admin.email} (${admin.role})`);
    console.log('Admin credentials: admin@libraryhub.com / Admin@123');

    // Create test users
    console.log('\nCreating test users...');
    const hashedTestUsers = await Promise.all(
      testUsers.map(async (testUser) => ({
        ...testUser,
        password: await bcrypt.hash(testUser.password, 10)
      }))
    );
    const createdTestUsers = await User.insertMany(hashedTestUsers);
    createdTestUsers.forEach((user) =>
      console.log(`User created: ${user.email} (${user.role})`)
    );

    // Insert books
    console.log('\nInserting books...');
    const insertedBooks = await Book.insertMany(books);
    console.log(`${insertedBooks.length} books inserted successfully.`);

    // Display summary
    console.log('\n=== Database Seeding Summary ===');
    console.log(`Total Users: ${await User.countDocuments()}`);
    console.log(`Total Books: ${await Book.countDocuments()}`);
    console.log(`\nAdmin Login Credentials:`);
    console.log('  Email: admin@libraryhub.com');
    console.log('  Password: Admin@123');
    console.log('  Role: admin');
    console.log('  Member ID: LIB-ADMIN-001');
    console.log(`\nTest User Credentials:`);
    console.log('  User: user@test.com / user123');
    console.log('  Librarian: librarian@test.com / librarian123');
    console.log('\n=== Seeding Complete! ===\n');
  } catch (error) {
    console.error('Error seeding database:', error);
    throw error;
  } finally {
    await mongoose.disconnect();
  }
};

// Run seeding
seedDatabase().catch(() => process.exit(1));
