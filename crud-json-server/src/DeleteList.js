// src/DeleteList.js
import React from "react";

export default function DeleteList({ singleId, deleteList }) {
  return (
    <div
      className="modal fade"
      id="deleteModal"
      tabIndex="-1"
      aria-labelledby="deleteModalLabel"
      aria-hidden="true"
    >
      <div className="modal-dialog">
        <div className="modal-content">
          <form onSubmit={(e) => deleteList(e, singleId)}>
            <div className="modal-header">
              <h5 className="modal-title" id="deleteModalLabel">Delete Book</h5>
              <button type="button" className="btn-close" data-bs-dismiss="modal" aria-label="Close" />
            </div>

            <div className="modal-body">
              Are you sure you want to delete this book?
            </div>

            <div className="modal-footer">
              <button type="button" className="btn btn-secondary" data-bs-dismiss="modal">
                Cancel
              </button>
              <button type="submit" className="btn btn-danger" data-bs-dismiss="modal">
                Delete
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
