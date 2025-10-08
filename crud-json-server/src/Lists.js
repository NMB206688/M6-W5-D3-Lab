// src/Lists.js
import React from "react";
import UpdateList from "./UpdateList";
import DeleteList from "./DeleteList";

export default function Lists({
  data,
  getSingleList,
  handleChange,
  updateList,
  deleteList,
  singleId,
  singleTitle,
  singleAuthor
}) {
  return (
    <div className="container mt-2">
      <h3 className="mb-3">Book List</h3>

      <table className="table align-middle">
        <thead>
          <tr>
            <th style={{ width: "55%" }}>Book Title</th>
            <th style={{ width: "25%" }}>Author</th>
            <th style={{ width: "20%" }}>Actions</th>
          </tr>
        </thead>
        <tbody>
          {data.map((b) => (
            <tr key={b.id}>
              <td>{b.title}</td>
              <td>{b.author}</td>
              <td>
                <button
                  className="btn btn-info btn-sm me-2"
                  data-bs-toggle="modal"
                  data-bs-target="#updateModal"
                  onClick={(e) => getSingleList(e, b.id)}
                >
                  Edit
                </button>
                <button
                  className="btn btn-warning btn-sm"
                  data-bs-toggle="modal"
                  data-bs-target="#deleteModal"
                  onClick={(e) => getSingleList(e, b.id)}
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
          {data.length === 0 && (
            <tr>
              <td colSpan="3" className="text-muted">
                No books yet.
              </td>
            </tr>
          )}
        </tbody>
      </table>

      {/* Modals */}
      <UpdateList
        singleId={singleId}
        singleTitle={singleTitle}
        singleAuthor={singleAuthor}
        handleChange={handleChange}
        updateList={updateList}
      />
      <DeleteList singleId={singleId} deleteList={deleteList} />
    </div>
  );
}
