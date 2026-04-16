/*
  # Add cover images to books and populate with popular children's books

  1. Schema Changes
    - Add `cover_image` column to `books` table to store image URLs
    - Update existing books with cover images

  2. New Data
    - Add popular children's books including:
      - Goosebumps series
      - Geronimo Stilton series
      - Other popular titles like Percy Jackson, Harry Potter, etc.
    - Each book includes a cover image URL from Pexels or placeholder images
*/

-- Add cover_image column
DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_name = 'books' AND column_name = 'cover_image'
  ) THEN
    ALTER TABLE books ADD COLUMN cover_image text DEFAULT '';
  END IF;
END $$;

-- Update existing books with cover images
UPDATE books SET cover_image = 'https://images.pexels.com/photos/7034478/pexels-photo-7034478.jpeg?auto=compress&cs=tinysrgb&w=800' WHERE title = 'To Kill a Mockingbird';
UPDATE books SET cover_image = 'https://images.pexels.com/photos/6373305/pexels-photo-6373305.jpeg?auto=compress&cs=tinysrgb&w=800' WHERE title = '1984';
UPDATE books SET cover_image = 'https://images.pexels.com/photos/4861373/pexels-photo-4861373.jpeg?auto=compress&cs=tinysrgb&w=800' WHERE title = 'Pride and Prejudice';
UPDATE books SET cover_image = 'https://images.pexels.com/photos/8111831/pexels-photo-8111831.jpeg?auto=compress&cs=tinysrgb&w=800' WHERE title = 'The Great Gatsby';
UPDATE books SET cover_image = 'https://images.pexels.com/photos/6373478/pexels-photo-6373478.jpeg?auto=compress&cs=tinysrgb&w=800' WHERE title = 'The Hobbit';
UPDATE books SET cover_image = 'https://images.pexels.com/photos/8111838/pexels-photo-8111838.jpeg?auto=compress&cs=tinysrgb&w=800' WHERE title = 'Sapiens';
UPDATE books SET cover_image = 'https://images.pexels.com/photos/8111765/pexels-photo-8111765.jpeg?auto=compress&cs=tinysrgb&w=800' WHERE title = 'The Catcher in the Rye';
UPDATE books SET cover_image = 'https://images.pexels.com/photos/8111769/pexels-photo-8111769.jpeg?auto=compress&cs=tinysrgb&w=800' WHERE title = 'Harry Potter and the Sorcerer''s Stone';

-- Insert new popular children's and young adult books
INSERT INTO books (title, author, genre, description, cover_image) VALUES
  (
    'Goosebumps: Welcome to Dead House',
    'R.L. Stine',
    'Horror Fiction',
    'The first book in the Goosebumps series. Amanda and Josh think their new house is strange, but they never imagined just how terrifying their new neighborhood would be.',
    'https://images.pexels.com/photos/6373478/pexels-photo-6373478.jpeg?auto=compress&cs=tinysrgb&w=800'
  ),
  (
    'Goosebumps: Stay Out of the Basement',
    'R.L. Stine',
    'Horror Fiction',
    'Dr. Brewer is doing strange experiments in the basement. His kids start to notice he is acting very weird. Is something growing down there?',
    'https://images.pexels.com/photos/5207262/pexels-photo-5207262.jpeg?auto=compress&cs=tinysrgb&w=800'
  ),
  (
    'Goosebumps: Monster Blood',
    'R.L. Stine',
    'Horror Fiction',
    'Evan visits his aunt and finds a can of Monster Blood at a mysterious toy store. The green slime is fun at first, but then it starts growing and growing...',
    'https://images.pexels.com/photos/8111769/pexels-photo-8111769.jpeg?auto=compress&cs=tinysrgb&w=800'
  ),
  (
    'Geronimo Stilton: Lost Treasure of the Emerald Eye',
    'Geronimo Stilton',
    'Adventure',
    'Geronimo Stilton, editor of The Rodent''s Gazette, sets off on a treasure hunt to a mysterious island in search of legendary treasure!',
    'https://images.pexels.com/photos/7034478/pexels-photo-7034478.jpeg?auto=compress&cs=tinysrgb&w=800'
  ),
  (
    'Geronimo Stilton: The Curse of the Cheese Pyramid',
    'Geronimo Stilton',
    'Adventure',
    'Geronimo travels to Egypt to investigate the mysterious disappearance of a priceless ancient papyrus. A thrilling adventure through the pyramids!',
    'https://images.pexels.com/photos/6373305/pexels-photo-6373305.jpeg?auto=compress&cs=tinysrgb&w=800'
  ),
  (
    'Geronimo Stilton: Attack of the Bandit Cats',
    'Geronimo Stilton',
    'Adventure',
    'The Pirate Cats travel back in time to steal Geronimo''s idea for a printing press! Can Geronimo and friends stop them?',
    'https://images.pexels.com/photos/4861373/pexels-photo-4861373.jpeg?auto=compress&cs=tinysrgb&w=800'
  ),
  (
    'Percy Jackson and the Lightning Thief',
    'Rick Riordan',
    'Fantasy Adventure',
    'Twelve-year-old Percy Jackson discovers he is a demigod and must prevent a war between the Greek gods by finding Zeus''s stolen lightning bolt.',
    'https://images.pexels.com/photos/8111831/pexels-photo-8111831.jpeg?auto=compress&cs=tinysrgb&w=800'
  ),
  (
    'Diary of a Wimpy Kid',
    'Jeff Kinney',
    'Realistic Fiction',
    'Greg Heffley chronicles his adventures in middle school in this hilarious and relatable diary-style novel filled with comics and laughs.',
    'https://images.pexels.com/photos/6373292/pexels-photo-6373292.jpeg?auto=compress&cs=tinysrgb&w=800'
  ),
  (
    'The Magic Tree House: Dinosaurs Before Dark',
    'Mary Pope Osborne',
    'Adventure',
    'Jack and Annie discover a magic tree house filled with books. When they open one about dinosaurs, they are transported back to prehistoric times!',
    'https://images.pexels.com/photos/8111765/pexels-photo-8111765.jpeg?auto=compress&cs=tinysrgb&w=800'
  ),
  (
    'Captain Underpants',
    'Dav Pilkey',
    'Comedy',
    'George and Harold are best friends who accidentally turn their mean principal into the superhero Captain Underpants using a hypno-ring!',
    'https://images.pexels.com/photos/8111838/pexels-photo-8111838.jpeg?auto=compress&cs=tinysrgb&w=800'
  ),
  (
    'Wonder',
    'R.J. Palacio',
    'Realistic Fiction',
    'August Pullman was born with facial differences that have kept him out of school. Now he is starting fifth grade and must face the challenges of fitting in.',
    'https://images.pexels.com/photos/7034478/pexels-photo-7034478.jpeg?auto=compress&cs=tinysrgb&w=800'
  ),
  (
    'The Chronicles of Narnia: The Lion, the Witch and the Wardrobe',
    'C.S. Lewis',
    'Fantasy',
    'Four children step through a wardrobe into the magical land of Narnia, where they must help Aslan defeat the evil White Witch.',
    'https://images.pexels.com/photos/5207262/pexels-photo-5207262.jpeg?auto=compress&cs=tinysrgb&w=800'
  )
ON CONFLICT DO NOTHING;