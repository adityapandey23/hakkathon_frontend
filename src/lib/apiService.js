import { apiFetch } from "./api";

export const bookService = {
  getAllBooks: async () => {
    return apiFetch("/api/books");
  },

  getBookById: async (id) => {
    return apiFetch(`/api/books/${id}`);
  },

  getBookStatus: async (id) => {
    return apiFetch(`/api/books/${id}/status`);
  },

  borrowBook: async (id) => {
    return apiFetch(`/api/books/${id}/borrow`, { method: "POST" });
  },

  returnBook: async (bookId, userId) => {
    return apiFetch(`/api/books/${bookId}/return`, {
      method: "POST",
      body: JSON.stringify({ userId }),
    });
  },

  getCategories: async () => {
    return apiFetch("/api/books/categories");
  },

  getAuthors: async () => {
    return apiFetch("/api/books/authors");
  },

  addBook: async (bookData) => {
    return apiFetch("/api/books", {
      method: "POST",
      body: JSON.stringify(bookData),
    });
  },
};

export const userService = {
  getAllUsers: async () => {
    const users = await apiFetch("/api/users");
    return users.map((u) => ({
      id: u.id,
      username: u.name,
      name: u.name,
      email: u.email,
      role: u.role,
      borrowedBookCount: u.borrowedBookCount ?? 0,
      fineAmount: u.fineAmount ?? 0,
    }));
  },

  getUserBorrowedBooks: async (userId) => {
    return apiFetch(`/api/users/${userId}/borrowed`);
  },

  getUserFine: async (userId) => {
    return apiFetch(`/api/users/${userId}/fine`);
  },

  payFine: async (userId, amount, bookId = null) => {
    return apiFetch(`/api/users/${userId}/fine/pay`, {
      method: "POST",
      body: JSON.stringify({ amount, bookId }),
    });
  },

  acceptReturn: async (userId, bookId) => {
    return apiFetch(`/api/users/${userId}/return/${bookId}`, {
      method: "POST",
    });
  },

  acceptFinePayment: async (userId) => {
    return apiFetch(`/api/users/${userId}/fine/accept`, {
      method: "POST",
    });
  },

  updateUserRole: async (userId, role) => {
    return apiFetch(`/api/users/${userId}/role`, {
      method: "PATCH",
      body: JSON.stringify({ role }),
    });
  },
};

export const authService = {
  login: async (credentials) => {
    return apiFetch("/api/auth/login", {
      method: "POST",
      body: JSON.stringify({
        email: credentials.email,
        password: credentials.password,
      }),
    });
  },

  register: async (data) => {
    return apiFetch("/api/auth/register", {
      method: "POST",
      body: JSON.stringify({
        name: data.name,
        email: data.email,
        password: data.password,
      }),
    });
  },
};
