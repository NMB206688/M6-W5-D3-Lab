// src/UpdateList.js
import React from "react";

export default function UpdateList({
  singleId,
  singleTitle,
  singleAuthor,
  handleChange,
  updateList
}) {
  return (
    <div
      className="modal fade"
      id="updateModal"
      tabIndex="-1"
      aria-labelledby="updateModalLabel"
      aria-hidden="true"
    >
      <div className="modal-dialog">
        <div className="modal-content">
          <form onSubmit={(e) => updateList(e, singleId)}>
            <div className="modal-header">
              <h5 className="modal-title" id="updateModalLabel">Edit Book</h5>
              <button type="button" className="btn-close" data-bs-dismiss="modal" aria-label="Close" />
            </div>

            <div className="modal-body">
              <div className="mb-3">
                <label htmlFor="singleTitle" className="form-label">Book Title</label>
                <input
                  id="singleTitle"
                  name="singleTitle"
                  className="form-control"
                  value={singleTitle}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="mb-3">
                <label htmlFor="singleAuthor" className="form-label">Author</label>
                <input
                  id="singleAuthor"
                  name="singleAuthor"
                  className="form-control"
                  value={singleAuthor}
                  onChange={handleChange}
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
  );
}
