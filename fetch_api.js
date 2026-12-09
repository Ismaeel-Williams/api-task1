// TODO: Store the API's base URL in a constant
const API = 'https://matthew-dean-brown.github.io/lifechoices_api/';

// TODO: Use fetch() with .then() to get all books and log them to the console

// fetch(API)
//     .then(data => data.json())
//     .then(data => console.log(data.books));

// TODO: Rewrite the same request as an async function using async/await
// async function fetchBooks() {
//     await fetch(API)
//     .then(data => data.json())
//     .then(data => console.log(data.books));
// }

// fetchBooks();

// TODO: Fetch a single book by its id and log its title and year using a template literal
// async function fetchBooks(id) {
//     await fetch(API)
//     .then(data => data.json())
//     .then(data => console.log(`title: ${data.books[id].title}, year: ${data.books[id].year}`));
// }
// fetchBooks(1);

// TODO: Check response.ok and throw an error if the request fails (test it with /books/999)
// async function fetchBooks(id) {
//     let response = await fetch(API);
//     if (!response.ok) {
//         throw new Error(`HTTP error! status: ${response.status}`);
//     } else {
//         let data = await response.json();
//         console.log(`title: ${data.books[id].title}, year: ${data.books[id].year}`);
//     }
// }

// fetchBooks(999);

// TODO: Wrap your requests in try...catch and log a friendly error message
// async function fetchBooks(id) {
//     try {
//         let response = await fetch(API);
//         let data = await response.json();
//         console.log(`title: ${data.books[id].title}, year: ${data.books[id].year}`);
//     } catch (error) {
//         console.error('There was a problem with the fetch operation:', error);
//     }
// }

// fetchBooks(0);

// TODO: Fetch the authors and the members at the same time using Promise.all()
async function fetchBooks() {
    try {
        const response = await fetch(API);
        const data = await response.json();

        const [authors, members] = await Promise.all([
            Promise.resolve(data.authors),
            Promise.resolve(data.members)
        ]);

        console.log(data.books);
        console.log(authors);
        console.log(members);

    } catch (error) {
        console.error('There was a problem:', error);
    }
}

fetchBooks();