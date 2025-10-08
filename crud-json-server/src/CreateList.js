// src/CreateList.js
import React from "react";

export default function CreateList({ title, author, handleChange, createList }) {
  return (
    <>
      {/* Add Book button (opens modal) */}
      <button
        type="button"
        className="btn btn-primary"
        data-bs-toggle="modal"
        data-bs-target="#addModal"
      >
        Add Book
      </button>

      {/* Add Book modal */}
      <div
        className="modal fade"
        id="addModal"
        tabIndex="-1"
        aria-labelledby="addModalLabel"
        aria-hidden="true"
      >
        <div className="modal-dialog">
          <div className="modal-content">
            <form onSubmit={createList}>
              <div className="modal-header">
                <h5 className="modal-title" id="addModalLabel">Add Book</h5>
                <button type="button" className="btn-close" data-bs-dismiss="modal" aria-label="Close" />
              </div>

              <div className="modal-body">
                <div className="mb-3">
                  <label htmlFor="title" className="form-label">Book Title</label>
                  <input
                    id="title"
                    name="title"
                    className="form-control"
                    value={title}
                    onChange={handleChange}
                    placeholder="Enter book title"
                    required
                  />
                </div>

                <div className="mb-3">
                  <label htmlFor="author" className="form-label">Author</label>
                  <input
                    id="author"
                    name="author"
                    className="form-control"
                    value={author}
                    onChange={handleChange}
                    placeholder="Enter author"
                    required
                  />
                </div>
              </div>

              <div className="modal-footer">
                <button type="button" className="btn btn-secondary" data-bs-dismiss="modal">
                  Cancel
                </button>
                <button type="submit" className="btn btn-primary" data-bs-dismiss="modal">
                  Save
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </>
  );
}
