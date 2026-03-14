'use client';

import { useEffect, useState } from 'react';
import { toast } from 'sonner';
import { userService } from '@/lib/apiService';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import StudentDetailModal from './StudentDetailModal';

export default function StudentsManagement() {
  const [students, setStudents] = useState([]);
  const [filteredStudents, setFilteredStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedStudent, setSelectedStudent] = useState(null);

  useEffect(() => {
    loadStudents();
  }, []);

  useEffect(() => {
    if (searchQuery) {
      const filtered = students.filter(student =>
        (student.username || student.name || '').toLowerCase().includes(searchQuery.toLowerCase()) ||
        student.email.toLowerCase().includes(searchQuery.toLowerCase())
      );
      setFilteredStudents(filtered);
    } else {
      setFilteredStudents(students);
    }
  }, [searchQuery, students]);

  const loadStudents = async () => {
    try {
      const data = await userService.getAllUsers();
      const studentsOnly = data.filter(user => user.role === 'student' || user.role === 'user');
      setStudents(studentsOnly);
      setFilteredStudents(studentsOnly);
    } catch (error) {
      console.error('Failed to load students:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleAcceptReturn = async (userId, bookId) => {
    try {
      await userService.acceptReturn(userId, bookId);
      loadStudents();
      toast.success('Book return accepted');
    } catch (error) {
      console.error('Failed to accept return:', error);
      toast.error('Failed to accept return');
    }
  };

  const handleAcceptFine = async (userId) => {
    try {
      await userService.acceptFinePayment(userId);
      loadStudents();
      toast.success('Fine payment accepted');
    } catch (error) {
      console.error('Failed to accept fine:', error);
      toast.error('Failed to accept fine payment');
    }
  };

  const handlePromoteToAdmin = async (userId) => {
    if (!confirm('Are you sure you want to promote this student to admin?')) return;
    try {
      await userService.updateUserRole(userId, 'admin');
      loadStudents();
      toast.success('Student promoted to admin');
    } catch (error) {
      console.error('Failed to update role:', error);
      toast.error(error.message || 'Failed to update role');
    }
  };

  if (loading) {
    return (
      <div className="flex h-screen items-center justify-center">
        <div className="text-gray-600">Loading...</div>
      </div>
    );
  }

  return (
    <div className="p-8">
      <div className="mb-6">
        <h1 className="text-2xl font-bold tracking-tight">Students</h1>
        <p className="text-gray-600">Manage student accounts and borrowed books.</p>
      </div>

      <div className="mb-6">
        <div className="relative max-w-md">
          <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">&#128269;</span>
          <Input
            type="text"
            placeholder="Search students..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10"
          />
          {searchQuery && (
            <button
              onClick={() => setSearchQuery('')}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
            >
              &#10005;
            </button>
          )}
        </div>
      </div>

      <div className="rounded-lg border bg-white">
        <table className="w-full">
          <thead className="border-b bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-sm font-semibold text-gray-600">STUDENT NAME</th>
              <th className="px-6 py-3 text-left text-sm font-semibold text-gray-600">EMAIL</th>
              <th className="px-6 py-3 text-left text-sm font-semibold text-gray-600">BORROWED BOOKS</th>
              <th className="px-6 py-3 text-left text-sm font-semibold text-gray-600">FINE AMOUNT</th>
              <th className="px-6 py-3 text-left text-sm font-semibold text-gray-600">ACTIONS</th>
            </tr>
          </thead>
          <tbody>
            {filteredStudents.length > 0 ? (
              filteredStudents.map((student) => (
                <tr key={student.id} className="border-b hover:bg-gray-50">
                  <td className="px-6 py-4 text-sm font-medium">{student.username || student.name}</td>
                  <td className="px-6 py-4 text-sm text-gray-600">{student.email}</td>
                  <td className="px-6 py-4 text-sm">
                    <span className={student.borrowedBookCount > 0 ? 'text-orange-600' : 'text-gray-600'}>
                      {student.borrowedBookCount} books
                    </span>
                  </td>
                  <td className="px-6 py-4 text-sm">
                    {student.fineAmount > 0 ? (
                      <span className="text-red-600 font-semibold">
                        ${student.fineAmount.toFixed(2)}
                      </span>
                    ) : (
                      <span className="text-green-600">$0.00</span>
                    )}
                  </td>
                  <td className="px-6 py-4 text-sm">
                    <div className="flex gap-2">
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => setSelectedStudent(student)}
                      >
                        View Details
                      </Button>
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => handlePromoteToAdmin(student.id)}
                        className="text-blue-600 hover:bg-blue-50 border-blue-200"
                      >
                        Make Admin
                      </Button>
                    </div>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="5" className="px-6 py-8 text-center text-gray-500">
                  No students found
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      <div className="mt-4 text-sm text-gray-600">
        <span>Showing {filteredStudents.length} of {students.length} students</span>
      </div>

      {selectedStudent && (
        <StudentDetailModal
          student={selectedStudent}
          onClose={() => setSelectedStudent(null)}
          onAcceptReturn={handleAcceptReturn}
          onAcceptFine={handleAcceptFine}
          onRefresh={loadStudents}
        />
      )}
    </div>
  );
}
