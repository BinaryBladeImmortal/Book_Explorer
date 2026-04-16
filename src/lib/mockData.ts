import type { Book } from './supabase';
import mockingbirdCover from '../../static_img/The Mockingbird Chronicles.avif';
import typescriptCover from '../../static_img/TypeScript for Fast Learners.jpg';
import uiDesignCover from '../../static_img/Designing UIs that Spark Joy.jpg';
import geronimoFantasyCover from '../../static_img/Geronimo Stilton The Kingdom of Fantasy.jpg';
import goosebumpsDummyCover from '../../static_img/Goosebumps Night of the Living Dummy.jpg';
import narniaWardrobeCover from '../../static_img/The Chronicles of Narnia The Lion, the Witch and the Wardrobe.jpg';
import harryPotterStoneCover from '../../static_img/Harry Potter and the Sorcerer\'s Stone.jpg';
import geronimoPyramidCover from '../../static_img/Geronimo Stilton The Curse of the Cheese Pyramid.jpg';
import goosebumpsMaskCover from '../../static_img/Goosebumps The Haunted Mask.jpg';
import narniaCaspianCover from '../../static_img/The Chronicles of Narnia Prince Caspian.jpg';
import goosebumpsCheeseCover from '../../static_img/Goosebumps Say Cheese and Die!.jpg';
import goosebumpsDeadHouseCover from '../../static_img/Goosebumps Welcome to Dead House.jpg';
import harryPotterChamberCover from '../../static_img/Harry Potter and the Chamber of Secrets.jpg';
import narniaDawnTreaderCover from '../../static_img/The Chronicles of Narnia The Voyage of the Dawn Treader.jpg';
import geronimoHauntedCover from '../../static_img/Geronimo Stilton Cat and Mouse in a Haunted House.jpg';

const nowIso = new Date().toISOString();

export const mockBooks: Book[] = [
  {
    id: '1',
    title: 'The Mockingbird Chronicles',
    author: 'Harper Q.',
    genre: 'Fiction',
    description:
      'A heartfelt story of memories, secrets, and the quiet power of forgiveness. Through moments of laughter and loss, “The Mockingbird Chronicles” reminds us that even the softest voices can echo forever.',
    cover_image: mockingbirdCover,
    created_at: nowIso,
    updated_at: nowIso,
  },
  {
    id: '2',
    title: 'TypeScript for Fast Learners',
    author: 'A. Dev',
    genre: 'Education',
    description:
      'Dive into TypeScript with clarity and confidence. This isn\'t just a manual — it\'s a fast-paced guide that takes you from beginner to builder, turning complex code into creativity.',
    cover_image: typescriptCover,
    created_at: nowIso,
    updated_at: nowIso,
  },
  {
    id: '3',
    title: 'Designing UIs that Spark Joy',
    author: 'M. Interface',
    genre: 'Design',
    description:
      'Discover the art of design that touches hearts. From color to motion, every chapter teaches how to craft interfaces that don\'t just look good — they feel right.',
    cover_image: uiDesignCover,
    created_at: nowIso,
    updated_at: nowIso,
  },
  {
    id: '4',
    title: 'Geronimo Stilton: The Kingdom of Fantasy',
    author: 'Geronimo Stilton',
    genre: "Children's",
    description:
      'Join Geronimo as he leaps into a land of dragons, fairies, and magic! A brave mouse, a wild adventure, and a quest that proves courage comes in all sizes.',
    cover_image: geronimoFantasyCover,
    created_at: nowIso,
    updated_at: nowIso,
  },
  {
    id: '5',
    title: 'Goosebumps: Night of the Living Dummy',
    author: 'R. L. Stine',
    genre: 'Horror',
    description:
      'A puppet that talks back… and won\'t stop. When Slappy comes to life, laughter turns to screams in this unforgettable Goosebumps classic.',
    cover_image: goosebumpsDummyCover,
    created_at: nowIso,
    updated_at: nowIso,
  },
  {
    id: '6',
    title: 'The Chronicles of Narnia: The Lion, the Witch and the Wardrobe',
    author: 'C. S. Lewis',
    genre: 'Fantasy',
    description:
      'Step through the wardrobe and enter a world frozen in time. Four children, one prophecy, and a lion\'s roar that can break the spell of eternal winter.',
    cover_image: narniaWardrobeCover,
    created_at: nowIso,
    updated_at: nowIso,
  },
  {
    id: '7',
    title: "Harry Potter and the Sorcerer's Stone",
    author: 'J. K. Rowling',
    genre: 'Fantasy',
    description:
      'Before the magic, there was a cupboard under the stairs. Follow Harry as he discovers friendship, courage, and the secret world waiting beyond Platform 9¾.',
    cover_image: harryPotterStoneCover,
    created_at: nowIso,
    updated_at: nowIso,
  },
  {
    id: '8',
    title: 'Geronimo Stilton: The Curse of the Cheese Pyramid',
    author: 'Geronimo Stilton',
    genre: "Children's",
    description:
      'Geronimo travels to Egypt on a simple assignment — but soon finds himself racing through tombs and solving ancient mysteries wrapped in mummies and mayhem!',
    cover_image: geronimoPyramidCover,
    created_at: nowIso,
    updated_at: nowIso,
  },
  {
    id: '9',
    title: 'Goosebumps: The Haunted Mask',
    author: 'R. L. Stine',
    genre: 'Horror',
    description:
      'A shy girl finds a Halloween mask that changes everything — her face, her voice, and maybe even her soul. Once it\'s on… it won\'t come off.',
    cover_image: goosebumpsMaskCover,
    created_at: nowIso,
    updated_at: nowIso,
  },
  {
    id: '10',
    title: 'The Chronicles of Narnia: Prince Caspian',
    author: 'C. S. Lewis',
    genre: 'Fantasy',
    description:
      'Narnia has changed, but heroes return when the land needs them most. The Pevensie siblings join Prince Caspian in a battle for freedom and faith.',
    cover_image: narniaCaspianCover,
    created_at: nowIso,
    updated_at: nowIso,
  },
  {
    id: '11',
    title: 'Goosebumps: Say Cheese and Die!',
    author: 'R. L. Stine',
    genre: 'Horror',
    description:
      'A camera that shows the future — but every photo brings bad luck. Each click reveals something darker, and there\'s no deleting what comes next.',
    cover_image: goosebumpsCheeseCover,
    created_at: nowIso,
    updated_at: nowIso,
  },
  {
    id: '12',
    title: 'Goosebumps: Welcome to Dead House',
    author: 'R. L. Stine',
    genre: 'Horror',
    description:
      'A new home. A quiet neighborhood. And a town that hides its dead too well. Welcome to Dark Falls — once you arrive, you might never leave.',
    cover_image: goosebumpsDeadHouseCover,
    created_at: nowIso,
    updated_at: nowIso,
  },
  {
    id: '13',
    title: "Harry Potter and the Chamber of Secrets",
    author: 'J. K. Rowling',
    genre: 'Fantasy',
    description:
      'Whispers in the walls, writing on the floor, and a legend that refuses to sleep. The Chamber has been opened — and only true bravery can close it again.',
    cover_image: harryPotterChamberCover,
    created_at: nowIso,
    updated_at: nowIso,
  },
  {
    id: '14',
    title: 'The Chronicles of Narnia: The Voyage of the Dawn Treader',
    author: 'C. S. Lewis',
    genre: 'Fantasy',
    description:
      'Set sail across shimmering seas and unknown worlds. A journey of faith, friendship, and wonder where every wave hides a new discovery.',
    cover_image: narniaDawnTreaderCover,
    created_at: nowIso,
    updated_at: nowIso,
  },
  {
    id: '15',
    title: 'Geronimo Stilton: Cat and Mouse in a Haunted House',
    author: 'Geronimo Stilton',
    genre: "Children's",
    description:
      'A storm, a spooky mansion, and one very nervous mouse! Geronimo must face his fears as he unravels the secrets of a truly haunted house.',
    cover_image: geronimoHauntedCover,
    created_at: nowIso,
    updated_at: nowIso,
  },
];

export async function fetchBooksMock(): Promise<Book[]> {
  await new Promise((r) => setTimeout(r, 250));
  
  // Shuffle the books array to randomize order on each refresh
  const shuffledBooks = [...mockBooks];
  for (let i = shuffledBooks.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffledBooks[i], shuffledBooks[j]] = [shuffledBooks[j], shuffledBooks[i]];
  }
  
  return shuffledBooks;
}

export async function fetchBookByIdMock(id: string): Promise<Book | null> {
  await new Promise((r) => setTimeout(r, 250));
  return mockBooks.find((b) => b.id === id) ?? null;
}


