const tableBody = document.getElementById("booksTable");
const searchInput = document.getElementById("searchInput");

// Fetch books from backend
async function loadBooks() {
  try {
    const res = await fetch("/books");
    const data = await res.json();
    displayBooks(data);

    // Search filter
    searchInput.addEventListener("input", () => {
      const query = searchInput.value.toLowerCase();
      const filtered = data.filter(book =>
        book.title.toLowerCase().includes(query) ||
        book.author.toLowerCase().includes(query) ||
        book.category.toLowerCase().includes(query)
      );
      displayBooks(filtered);
    });

  } catch (err) {
    console.error("Error fetching books:", err);
    tableBody.innerHTML = `<tr><td colspan="5" style="text-align:center;color:red;">Failed to load books</td></tr>`;
  }
}

function displayBooks(books) {
  tableBody.innerHTML = "";
  books.forEach(book => {
    const tr = document.createElement("tr");
    tr.innerHTML = `
      <td>${book.title}</td>
      <td>${book.author}</td>
      <td><span class="badge ${book.category.replace(/\s+/g,'')}">${book.category}</span></td>
      <td>${book.publishedYear}</td>
      <td>${book.availableCopies}</td>
    `;
    tableBody.appendChild(tr);
  });
}

loadBooks();
