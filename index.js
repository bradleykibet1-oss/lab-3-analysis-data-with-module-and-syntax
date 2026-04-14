// Bookstore object
const bookStore = {
    name: "Flatbooks Bookstore",
    books: [
        {
            title: "The Alchemist",
            author: "Paulo Coelho",
            image: "https://covers.openlibrary.org/b/id/8108696-L.jpg"
        },
        {
            title: "Atomic Habits",
            author: "James Clear",
            image: "https://covers.openlibrary.org/b/id/11153203-L.jpg"
        },
        {
            title: "1984",
            author: "George Orwell",
            image: "https://covers.openlibrary.org/b/id/7222246-L.jpg"
        }
    ]
};

// Update bookstore title
const bookStoreTitle = document.getElementById("header");
bookStoreTitle.textContent = bookStore.name;

// Select book list
const bookList = document.getElementById("book-list");

// Loop through books
bookStore.books.forEach((book) => {

    const bookContainer = document.createElement("li");
    const bookTitle = document.createElement("h3");
    const bookAuthor = document.createElement("p");
    const bookImage = document.createElement("img");

    bookTitle.textContent = book.title;
    bookAuthor.textContent = "by " + book.author;
    bookImage.src = book.image;
    bookImage.alt = book.title;

    bookContainer.appendChild(bookImage);
    bookContainer.appendChild(bookTitle);
    bookContainer.appendChild(bookAuthor);

    bookList.appendChild(bookContainer);
});