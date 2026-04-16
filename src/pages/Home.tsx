import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { supabase, Book, isSupabaseConfigured } from '../lib/supabase';
import { fetchBooksMock } from '../lib/mockData';
import BookList from '../components/BookList';
import { Search, Plus, Library, Sparkles } from 'lucide-react';
import { motion } from 'framer-motion';

export default function Home() {
  const [books, setBooks] = useState<Book[]>([]);
  const [filteredBooks, setFilteredBooks] = useState<Book[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedGenre, setSelectedGenre] = useState('All');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (isSupabaseConfigured) {
      fetchBooks();
    } else {
      fetchBooksFromMock();
    }
  }, []);

  useEffect(() => {
    filterBooks();
  }, [searchTerm, selectedGenre, books]);

  const fetchBooks = async () => {
    if (!supabase) return;
    const { data, error } = await supabase
      .from('books')
      .select('*')
      .order('created_at', { ascending: false });

    if (error) {
      console.error('Error fetching books:', error);
    } else {
      setBooks(data || []);
    }
    setLoading(false);
  };

  const fetchBooksFromMock = async () => {
    const data = await fetchBooksMock();
    setBooks(data);
    setLoading(false);
  };

  const filterBooks = () => {
    let filtered = books;

    if (searchTerm) {
      filtered = filtered.filter(
        (book) =>
          book.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
          book.author.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    if (selectedGenre !== 'All') {
      filtered = filtered.filter((book) => book.genre === selectedGenre);
    }

    setFilteredBooks(filtered);
  };

  const genres = ['All', ...Array.from(new Set(books.map((book) => book.genre)))];

  // When Supabase is not configured, we now load mock data instead of showing an error UI

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
      className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-slate-50"
    >
      <div className="absolute inset-0 bg-grid-pattern opacity-5 pointer-events-none"></div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-10">
          <motion.div
            initial={{ y: -20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.1 }}
            className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-8"
          >
            <div className="flex items-center gap-4">
              <div className="bg-gradient-to-br from-blue-600 to-blue-700 p-4 rounded-2xl shadow-xl">
                <Library className="w-10 h-10 text-white" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <h1 className="text-5xl font-black text-gray-900 tracking-tight">
                    Book Explorer
                  </h1>
                  <Sparkles className="w-7 h-7 text-amber-400 fill-amber-400" />
                </div>
                <p className="text-gray-600 mt-2 text-lg">
                  Discover amazing stories and adventures
                </p>
              </div>
            </div>
            <Link
              to="/add"
              className="group bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white font-bold py-4 px-8 rounded-xl transition-all duration-200 flex items-center gap-3 shadow-lg hover:shadow-xl hover:-translate-y-0.5"
            >
              <Plus className="w-6 h-6 group-hover:rotate-90 transition-transform duration-200" />
              Add Book
            </Link>
          </motion.div>

          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-xl p-6 border border-gray-100"
          >
            <div className="flex flex-col md:flex-row gap-4">
              <div className="flex-1 relative group">
                <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5 group-focus-within:text-blue-600 transition-colors" />
                <input
                  type="text"
                  placeholder="Search for books or authors..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-12 pr-4 py-4 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all bg-white"
                />
              </div>
              <select
                value={selectedGenre}
                onChange={(e) => setSelectedGenre(e.target.value)}
                className="px-6 py-4 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all bg-white font-medium text-gray-700 cursor-pointer hover:border-blue-300"
              >
                {genres.map((genre) => (
                  <option key={genre} value={genre}>
                    {genre}
                  </option>
                ))}
              </select>
            </div>
            <div className="mt-4 flex items-center gap-2 text-sm text-gray-500">
              <span className="font-semibold text-blue-600">{filteredBooks.length}</span>
              {filteredBooks.length === 1 ? 'book' : 'books'} found
            </div>
          </motion.div>
        </div>

        {loading ? (
          <div className="text-center py-20">
            <div className="inline-block animate-spin rounded-full h-16 w-16 border-4 border-blue-600 border-t-transparent"></div>
            <p className="text-gray-600 mt-6 text-lg font-medium">Loading books...</p>
          </div>
        ) : (
          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.3 }}
          >
            <BookList books={filteredBooks} />
          </motion.div>
        )}
      </div>
    </motion.div>
  );
}
