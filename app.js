const API_URL = 'http://localhost:5000/books'; // Ganti sesuai URL backend
const bookList = document.getElementById('book-list');
const loading = document.getElementById('loading');
const form = document.getElementById('add-book-form');
let books = [];

// Ambil data buku dari backend
async function fetchBooks() {
  loading.style.display = 'block';
  bookList.innerHTML = '';
  try {
    const res = await fetch(API_URL);
    books = await res.json();
    renderBooks();
  } catch (err) {
    loading.textContent = 'Gagal memuat data. Periksa koneksi backend.';
  } finally {
    loading.style.display = 'none';
  }
}

// Tampilkan daftar buku
function renderBooks() {
  bookList.innerHTML = '';
  books.forEach(book => {
    const li = document.createElement('li');
    li.classList.add('book-item');

    const info = document.createElement('span');
    info.classList.add('book-info');
    info.textContent = `${book.title} - ${book.author}`;

    const actions = document.createElement('div');
    actions.classList.add('book-actions');

    const editBtn = document.createElement('button');
    editBtn.textContent = 'Edit';
    editBtn.classList.add('edit-btn');
    editBtn.onclick = () => editBook(book.id);

    const delBtn = document.createElement('button');
    delBtn.textContent = 'Hapus';
    delBtn.classList.add('delete-btn');
    delBtn.onclick = () => deleteBook(book.id);

    actions.appendChild(editBtn);
    actions.appendChild(delBtn);

    li.appendChild(info);
    li.appendChild(actions);
    bookList.appendChild(li);
  });
}

// Tambah buku baru
form.addEventListener('submit', async (e) => {
  e.preventDefault();
  const title = document.getElementById('title').value.trim();
  const author = document.getElementById('author').value.trim();
  if (!title || !author) return;

  await fetch(API_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ title, author }),
  });

  form.reset();
  fetchBooks();
});

// Edit buku
async function editBook(id) {
  const newTitle = prompt('Masukkan judul baru:');
  const newAuthor = prompt('Masukkan penulis baru:');
  if (!newTitle || !newAuthor) return;

  await fetch(`${API_URL}/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ title: newTitle, author: newAuthor }),
  });

  fetchBooks();
}

// Hapus buku
async function deleteBook(id) {
  if (!confirm('Yakin ingin menghapus buku ini?')) return;

  await fetch(`${API_URL}/${id}`, {
    method: 'DELETE',
  });

  fetchBooks();
}

// Inisialisasi
fetchBooks();
