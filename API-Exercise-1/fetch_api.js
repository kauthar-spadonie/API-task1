// TODO: Store the API’s base URL in a constant
const BASE_URL = `https://matthew-dean-brown.github.io/lifechoices_api/`;

// TODO: Use fetch() with .then() to get all books and log them to the console
fetch(BASE_URL)
  .then(function (res) {
    if (!res.ok) {
      throw new Error(`Request failed with status ${res.status}`);
    }
    return res.json();
  })
  .then(function (data) {
    console.log(data.books);
  })
  .catch(function (error) {
    console.error("Could not load books:", error.message);
  });

// TODO: Rewrite the same request as an async function using async/await
async function fetchData() {
  try {
    const res = await fetch(BASE_URL);

    if (!res.ok) {
      throw new Error(`Request failed with status ${res.status}`);
    }

    const data = await res.json();
    console.log(data.books);
  } catch (error) {
    console.error("Could not load books:", error.message);
  }
}
fetchData();

// TODO: Fetch a single book by its id and log its title and year using a template literal
async function getBookById(id) {
  try {
    const response = await fetch(BASE_URL);

    if (!response.ok) {
      throw new Error(`Request failed with status ${response.status}`);
    }

    const data = await response.json();
    const book = data.books.find((item) => String(item.id) === String(id));

    if (!book) {
      throw new Error(`Book with id ${id} not found`);
    }

    console.log(`${book.title} (${book.year})`);
  } catch (error) {
    console.error(error.message);
  }
}
getBookById(1);

// TODO: Check response.ok and throw an error if the request fails (test it with /books/999)
async function checkBookResponse(id) {
  const response = await fetch(BASE_URL);

  if (!response.ok) {
    throw new Error(`Request failed with status ${response.status}`);
  }

  const data = await response.json();
  const book = data.books.find((item) => String(item.id) === String(id));

  if (!book) {
    throw new Error(`Book with id ${id} not found`);
  }

  console.log(book);
}
// Test with a book ID that does not exist
checkBookResponse(999);

// TODO: Wrap your requests in try...catch and log a friendly error message
async function getBookSafely(id) {
  try {
    const response = await fetch(BASE_URL);

    if (!response.ok) {
      throw new Error(`Request failed with status ${response.status}`);
    }

    const data = await response.json();
    const book = data.books.find((item) => String(item.id) === String(id));

    if (!book) {
      throw new Error(`Book with id ${id} not found`);
    }

    console.log(`${book.title} (${book.year})`);
  } catch (error) {
    console.error(`Oops! Could not load that book: ${error.message}`);
  }
}
getBookSafely(2);

// TODO: Fetch the authors and the members at the same time using Promise.all()
async function fetchAuthorsAndMembers() {
  try {
    const [authorsRes, membersRes] = await Promise.all([
      fetch(BASE_URL),
      fetch(BASE_URL),
    ]);

    if (!authorsRes.ok || !membersRes.ok) {
      throw new Error("Failed to fetch data");
    }

    const [authorsData, membersData] = await Promise.all([
      authorsRes.json(),
      membersRes.json(),
    ]);

    console.log("Authors:", authorsData.authors);
    console.log("Members:", membersData.members);
  } catch (error) {
    console.error(`Oops! Could not load authors and members: ${error.message}`);
  }
}
fetchAuthorsAndMembers();
