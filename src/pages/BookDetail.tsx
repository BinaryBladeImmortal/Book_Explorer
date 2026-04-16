import { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { supabase, Book, isSupabaseConfigured } from '../lib/supabase';
import { fetchBookByIdMock } from '../lib/mockData';
import BookDetails from '../components/BookDetails';
import { ArrowLeft } from 'lucide-react';
import { motion } from 'framer-motion';

export default function BookDetail() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [book, setBook] = useState<Book | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!id) return;
    if (isSupabaseConfigured) {
      fetchBook(id);
    } else {
      fetchBookFromMock(id);
    }
  }, [id]);

  const fetchBook = async (bookId: string) => {
    if (!supabase) return;
    const { data, error } = await supabase
      .from('books')
      .select('*')
      .eq('id', bookId)
      .maybeSingle();

    if (error) {
      console.error('Error fetching book:', error);
      navigate('/');
    } else if (!data) {
      navigate('/');
    } else {
      setBook(data);
    }
    setLoading(false);
  };

  const fetchBookFromMock = async (bookId: string) => {
    const data = await fetchBookByIdMock(bookId);
    if (!data) {
      navigate('/');
      return;
    }
    setBook(data);
    setLoading(false);
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
          <p className="text-gray-600 mt-4">Loading book details...</p>
        </div>
      </div>
    );
  }

  // When Supabase is not configured, we now load mock data instead of showing an error UI

  if (!book) {
    return null;
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.4 }}
      className="min-h-screen bg-gray-50"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-blue-600 hover:text-blue-700 font-semibold mb-6 transition"
        >
          <ArrowLeft className="w-5 h-5" />
          Back to Books
        </Link>
        <BookDetails book={book} />
      </div>
    </motion.div>
  );
}
