// TODO: Store the API's base URL in a constant
const API = 'https://matthew-dean-brown.github.io/lifechoices_api/';

// TODO: Use fetch() with .then() to get all books and log them to the console

fetch(API + 'books').then(response => response.json()).then(console.log);

// TODO: Rewrite the same request as an async function using async/await
async function fetchBooks() {
    await fetch(API + 'books').then(response => response.json()).then(console.log);
}

// TODO: Fetch a single book by its id and log its title and year using a template literal
async function fetchBooks(id) {
    await fetch(API + `books/${id}`).then(response => response.json()).then(console.log);
    let book = await fetch(API + `books/${id}`).then(response => response.json());
    console.log(`title: ${book.title}, year: ${book.year}`);
}

// TODO: Check response.ok and throw an error if the request fails (test it with /books/999)
async function fetchBooks(id) {
    let response = await fetch(API + `books/${id}`);
    if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
    }
}

// TODO: Wrap your requests in try...catch and log a friendly error message
try {
    async function fetchBooks(id) {
    await fetch(API + `books/${id}`).then(response => response.json()).then(console.log);
    let book = await fetch(API + `books/${id}`).then(response => response.json());
    console.log(`title: ${book.title}, year: ${book.year}`);
}
} catch (error) {
    console.error('There was a problem with the fetch operation:', error);
}

// TODO: Fetch the authors and the members at the same time using Promise.all()
try {
    fetch(API + 'authors').then(response => response.json());
    fetch(API + 'members').then(response => response.json());
    Promise.all([fetch(API + 'authors').then(response => response.json()), fetch(API + 'members').then(response => response.json())]).then(([authors, members]) => {
        console.log('Authors:', authors);
        console.log('Members:', members);
    });
} catch (error) {
    console.error('There was a problem with the fetch operation:', error);
}