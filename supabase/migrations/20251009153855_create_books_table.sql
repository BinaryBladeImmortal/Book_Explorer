/*
  # Create books table for Book Explorer app

  1. New Tables
    - `books`
      - `id` (uuid, primary key) - Unique identifier for each book
      - `title` (text, required) - Book title
      - `author` (text, required) - Book author
      - `genre` (text, required) - Book genre/category
      - `description` (text, required) - Book description
      - `created_at` (timestamptz) - Timestamp when book was added
      - `updated_at` (timestamptz) - Timestamp when book was last updated

  2. Security
    - Enable RLS on `books` table
    - Add policy for anyone to read books (public read access)
    - Add policy for anyone to insert books (public write access for demo purposes)

  3. Sample Data
    - Insert example books to populate the app
*/

-- Create books table
CREATE TABLE IF NOT EXISTS books (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  author text NOT NULL,
  genre text NOT NULL,
  description text NOT NULL,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Enable RLS
ALTER TABLE books ENABLE ROW LEVEL SECURITY;

-- Allow public read access (anyone can view books)
CREATE POLICY "Anyone can read books"
  ON books
  FOR SELECT
  USING (true);

-- Allow public insert access (anyone can add books)
CREATE POLICY "Anyone can insert books"
  ON books
  FOR INSERT
  WITH CHECK (true);

-- Insert sample books
INSERT INTO books (title, author, genre, description) VALUES
  (
    'To Kill a Mockingbird',
    'Harper Lee',
    'Fiction',
    'A classic novel depicting racial injustice in the American South through the eyes of young Scout Finch.'
  ),
  (
    '1984',
    'George Orwell',
    'Dystopian',
    'A dystopian social science fiction novel and cautionary tale about the dangers of totalitarianism.'
  ),
  (
    'Pride and Prejudice',
    'Jane Austen',
    'Romance',
    'A romantic novel of manners that follows the character development of Elizabeth Bennet.'
  ),
  (
    'The Great Gatsby',
    'F. Scott Fitzgerald',
    'Fiction',
    'A tragic story of Jay Gatsby and his pursuit of the American Dream in the Jazz Age.'
  ),
  (
    'The Hobbit',
    'J.R.R. Tolkien',
    'Fantasy',
    'A fantasy novel about the adventures of hobbit Bilbo Baggins in Middle-earth.'
  ),
  (
    'Sapiens',
    'Yuval Noah Harari',
    'Non-Fiction',
    'A brief history of humankind, exploring how Homo sapiens came to dominate the world.'
  ),
  (
    'The Catcher in the Rye',
    'J.D. Salinger',
    'Fiction',
    'A story about teenage rebellion and alienation narrated by Holden Caulfield.'
  ),
  (
    'Harry Potter and the Sorcerer''s Stone',
    'J.K. Rowling',
    'Fantasy',
    'The first novel in the Harry Potter series about a young wizard discovering his magical heritage.'
  )
ON CONFLICT DO NOTHING;