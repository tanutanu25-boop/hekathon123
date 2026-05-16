import React, { useState } from "react";

function App() {
  // Sample data (you can replace with API data later)
  const users = [
    "Ali", "John", "Sara", "Ayesha", "David",
    "Ravi", "Emma", "Noah", "Sophia", "Liam",
    "Mia", "Oliver"
  ];

  const itemsPerPage = 3;

  const [page, setPage] = useState(1);

  // total pages
  const totalPages = Math.ceil(users.length / itemsPerPage);

  // calculate current items
  const startIndex = (page - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;

  const currentItems = users.slice(startIndex, endIndex);

  // next button
  function nextPage() {
    if (page < totalPages) {
      setPage(page + 1);
    }
  }

  // previous button
  function prevPage() {
    if (page > 1) {
      setPage(page - 1);
    }
  }

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h2>Pagination Example</h2>

      <ul style={{ listStyle: "none" }}>
        {currentItems.map((user, index) => (
          <li key={index}>{user}</li>
        ))}
      </ul>

      <div style={{ marginTop: "20px" }}>
        <button onClick={prevPage} disabled={page === 1}>
          Prev
        </button>

        <span style={{ margin: "0 10px" }}>
          Page {page} of {totalPages}
        </span>

        <button onClick={nextPage} disabled={page === totalPages}>
          Next
        </button>
      </div>
    </div>
  );
}

export default App;