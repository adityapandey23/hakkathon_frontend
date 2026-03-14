'use client';

import { useEffect, useState } from 'react';
import { toast } from 'sonner';
import { Button } from '@/components/ui/button';
import { userService } from '@/lib/apiService';

export default function StudentDetailModal({ student, onClose, onAcceptReturn, onAcceptFine, onRefresh }) {
  const [borrowedBooks, setBorrowedBooks] = useState([]);
  const [fineData, setFineData] = useState({ fineAmount: 0, overdueBooks: [] });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadStudentData();
  }, [student]);

  const loadStudentData = async () => {
    setLoading(true);
    try {
      const [books, fine] = await Promise.all([
        userService.getUserBorrowedBooks(student.id),
        userService.getUserFine(student.id),
      ]);
      setBorrowedBooks(books);
      setFineData(fine);
    } catch (error) {
      console.error('Failed to load student data:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleAcceptReturn = async (bookId) => {
    await onAcceptReturn(student.id, bookId);
    onRefresh();
    loadStudentData();
  };

  const handleAcceptFine = async () => {
    await onAcceptFine(student.id);
    onRefresh();
    loadStudentData();
  };

  const handlePromoteToAdmin = async () => {
    if (!confirm(`Promote ${student.username || student.name} to admin?`)) return;
    try {
      await userService.updateUserRole(student.id, 'admin');
      onRefresh();
      onClose();
      toast.success('Student promoted to admin');
    } catch (error) {
      console.error('Failed to promote:', error);
      toast.error(error.message || 'Failed to update role');
    }
  };

  const formatDate = (dateStr) => {
    if (!dateStr) return 'N/A';
    return new Date(dateStr).toLocaleDateString('en-US', {
      month: 'short', day: 'numeric', year: 'numeric',
    });
  };

  const isOverdue = (dueDate) => {
    if (!dueDate) return false;
    return new Date(dueDate) < new Date();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm">
      <div className="w-full max-w-2xl rounded-lg bg-white p-6 shadow-xl max-h-[90vh] overflow-y-auto">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-xl font-bold">Student Details</h2>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600"
          >
            &#10005;
          </button>
        </div>

        <div className="mb-6 rounded-lg bg-gray-50 p-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <p className="text-sm text-gray-600">Name</p>
              <p className="font-semibold">{student.username || student.name}</p>
            </div>
            <div>
              <p className="text-sm text-gray-600">Email</p>
              <p className="font-semibold">{student.email}</p>
            </div>
            <div>
              <p className="text-sm text-gray-600">Borrowed Books</p>
              <p className="font-semibold">{loading ? '...' : borrowedBooks.length}</p>
            </div>
            <div>
              <p className="text-sm text-gray-600">Fine Amount</p>
              <p className={`font-semibold ${fineData.fineAmount > 0 ? 'text-red-600' : 'text-green-600'}`}>
                ${fineData.fineAmount?.toFixed(2) || '0.00'}
              </p>
            </div>
          </div>
        </div>

        <div className="mb-4">
          <h3 className="mb-3 text-lg font-semibold">Borrowed Books</h3>
          {loading ? (
            <p className="text-gray-500">Loading books...</p>
          ) : borrowedBooks.length > 0 ? (
            <div className="space-y-3">
              {borrowedBooks.map((book) => (
                <div key={book.id} className="flex items-center justify-between rounded-lg border p-4">
                  <div>
                    <p className="font-semibold">{book.title}</p>
                    <p className="text-sm text-gray-600">by {book.author}</p>
                    <p className="text-xs text-gray-500">{book.category}</p>
                    <p className={`text-xs mt-1 ${isOverdue(book.dueDate) ? 'text-red-600 font-semibold' : 'text-gray-500'}`}>
                      Due: {formatDate(book.dueDate)}
                      {isOverdue(book.dueDate) && ' (OVERDUE)'}
                    </p>
                  </div>
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => handleAcceptReturn(book.id)}
                    className="text-green-600 hover:bg-green-50"
                  >
                    Accept Return
                  </Button>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-gray-500">No borrowed books</p>
          )}
        </div>

        {fineData.fineAmount > 0 && (
          <div className="mb-4 rounded-lg border border-red-200 bg-red-50 p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="font-semibold text-red-900">Outstanding Fine</p>
                <p className="text-2xl font-bold text-red-600">
                  ${fineData.fineAmount.toFixed(2)}
                </p>
                <p className="text-xs text-red-700 mt-1">
                  {fineData.overdueBooks?.length || 0} overdue book(s)
                </p>
              </div>
              <Button
                onClick={handleAcceptFine}
                className="bg-green-600 hover:bg-green-700"
              >
                Accept Payment
              </Button>
            </div>
          </div>
        )}

        <div className="mb-4 rounded-lg border border-blue-200 bg-blue-50 p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="font-semibold text-blue-900">Role Management</p>
              <p className="text-sm text-blue-700">
                Current role: <span className="font-mono">{student.role}</span>
              </p>
            </div>
            <Button
              onClick={handlePromoteToAdmin}
              className="bg-blue-600 hover:bg-blue-700"
            >
              Promote to Admin
            </Button>
          </div>
        </div>

        <div className="flex justify-end pt-4">
          <Button variant="outline" onClick={onClose}>
            Close
          </Button>
        </div>
      </div>
    </div>
  );
}
