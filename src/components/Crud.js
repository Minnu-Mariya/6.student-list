import React, { useState } from "react";
import Navbar from "./Navbar";

function Crud() {

  const [items, setItems] = useState([
    { id: 1, name: "John" },
    { id: 2, name: "David" },
    { id: 3, name: "William" }
  ]);

  const [itemName, setItemName] = useState("");
  const [editingItemId, setEditingItemId] = useState(null);
  const [editedItemName, setEditedItemName] = useState("");
  const [searchTerm, setSearchTerm] = useState("");

  // Handle input change
  const handleInputChange = (event) => {
    setItemName(event.target.value);
  };

  // CREATE
  const handleSubmit = (event) => {
    event.preventDefault();

    if (itemName.trim() === "") return;

    const newItem = {
      id: items.length + 1,
      name: itemName
    };

    setItems([...items, newItem]);
    setItemName("");
  };

  // DELETE
  const handleDelete = (id) => {
    const filteredItems = items.filter((item) => item.id !== id);
    setItems(filteredItems);
  };

  // EDIT
  const handleEditItem = (item) => {
    setEditingItemId(item.id);
    setEditedItemName(item.name);
  };

  const handleSaveItem = () => {
    if (editedItemName.trim() === "") return;

    const updatedItems = items.map((item) =>
      item.id === editingItemId
        ? { ...item, name: editedItemName }
        : item
    );

    setItems(updatedItems);
    setEditingItemId(null);
    setEditedItemName("");
  };

  const handleCancelEdit = () => {
    setEditingItemId(null);
    setEditedItemName("");
  };

  // SEARCH (Real-time filtering)
  const filteredItems = items.filter((item) =>
    item.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div>
      <Navbar />
      <br />

      <div className="container">

        <h2>Simple CRUD</h2>

        {/* CREATE FORM */}
        <form onSubmit={handleSubmit}>
          <label>Enter Name: </label>
          <input
            type="text"
            value={itemName}
            onChange={handleInputChange}
          />
          <button className="btn btn-success btn-sm" type="submit">
            Add
          </button>
        </form>

        <br />

        {/* SEARCH */}
        <label>Search Name: </label>
        <input
          type="text"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />

        <br /><br />

        {/* LIST TABLE */}
        <table className="table table-bordered table-dark">
          <thead>
            <tr>
              <th>ID</th>
              <th>Name</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>
            {filteredItems.length === 0 ? (
              <tr>
                <td colSpan="3" className="text-center">
                  No items found
                </td>
              </tr>
            ) : (
              filteredItems.map((item) => (
                <tr key={item.id}>
                  <td>{item.id}</td>

                  <td>
                    {editingItemId === item.id ? (
                      <input
                        type="text"
                        value={editedItemName}
                        onChange={(e) =>
                          setEditedItemName(e.target.value)
                        }
                      />
                    ) : (
                      item.name
                    )}
                  </td>

                  <td>
                    {editingItemId === item.id ? (
                      <>
                        <button
                          className="btn btn-primary btn-sm"
                          onClick={handleSaveItem}
                        >
                          Save
                        </button>
                        <button
                          className="btn btn-secondary btn-sm"
                          onClick={handleCancelEdit}
                        >
                          Cancel
                        </button>
                      </>
                    ) : (
                      <>
                        <button
                          className="btn btn-primary btn-sm"
                          onClick={() => handleEditItem(item)}
                        >
                          Edit
                        </button>
                        <button
                          className="btn btn-danger btn-sm"
                          onClick={() => handleDelete(item.id)}
                        >
                          Delete
                        </button>
                      </>
                    )}
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>

      </div>
    </div>
  );
}

export default Crud;