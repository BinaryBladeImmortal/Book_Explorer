import { useNavigate, Link } from 'react-router-dom';
import AddBookForm from '../components/AddBookForm';
import { ArrowLeft } from 'lucide-react';
import { motion } from 'framer-motion';

export default function AddBook() {
  const navigate = useNavigate();

  const handleSuccess = () => {
    navigate('/');
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ duration: 0.3 }}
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
        <AddBookForm onSuccess={handleSuccess} />
      </div>
    </motion.div>
  );
}
