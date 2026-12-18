import useFetch from "../hooks/fetcher"
import Loader from "../components/loader"
import { useState } from 'react'
import Modal from "../components/modal";
import ManufacturerForm from "../components/forms/manufacturerForm";

function AllManufacturers() {
  const [modal, setModal] = useState(null)
  const [search, setSearch] = useState('')
  const { data: manufacturers, loading, error, fetchData: fetchManufacturers } = useFetch(`/api/manufacturers?search=${encodeURIComponent(search)}`)
  const { data: dealers } = useFetch('/api/dealers')

  const { fetchData: saveManufacturer } = useFetch("/api/manufacturers", {
    immediate: false,
  });

  const {
    fetchData: deleteManufacturer,
  } = useFetch("/api/manufacturers/", {
    method: "DELETE",
    immediate: false,
  });


  const handleDelete = async (id) => {
    const result = await deleteManufacturer({}, `/api/manufacturers/${id}`);

    if (result !== null) {
      await fetchManufacturers();
    }
  };

  const handleSave = async (values) => {
    const id = modal.manufacturer?.id;

    const result = await saveManufacturer(
      {
        method: id ? "PUT" : "POST",
        body: JSON.stringify(values),
      },
      id ? `/api/manufacturers/${id}` : "/api/manufacturers",
    );

    if (result !== null) {
      handleClose();
      await fetchManufacturers();
    }
  };

  const handleEdit = ( manufacturer ) => {
    setModal({ manufacturer });
  };

  const handleCreate = () => {
    setModal({ manufacturer: null });
  };

  const handleClose = () => {
    setModal(null)
  }

  if (loading && !manufacturers) {
    return <Loader />;
  }
  if (error) {
    return(<h1> Something get wrong</h1>)
  }

  return (
    <>
      {modal && (
        <Modal
          title={modal.manufacturer ? "Edit manufacturer" : "Create manufacturer"}
          onClose={handleClose}
        >
          <ManufacturerForm
            manufacturer={modal.manufacturer}
            onSubmit={handleSave}
            onClose={handleClose}
            dealers={dealers}
          />
        </Modal>
      )}
      <div className="flex justify-between">
        <input
          type="search"
          className="input block"
          placeholder="Search manufacturers..."
          value={search}
          onChange={e => setSearch(e.target.value)}
        />

        <button
          className="btn btn-primary p-2 mb-4 block"
          onClick={() => handleCreate()}
        >
          Add new Manufacturer
        </button>
      </div>

      <div className="overflow-x-auto rounded-box border border-base-content/5 bg-base-100">
        <table className="table">
          <thead>
            <tr>
              <th>Name</th>
            </tr>
          </thead>
          <tbody>
            {manufacturers?.map((manufacturer) => (
              <tr key={manufacturer.id}>
                <td>{manufacturer.name}</td>
                <td>
                  <button
                    className="btn btn-primary"
                    onClick={() => handleEdit(manufacturer)}
                  >
                    Edit
                  </button>
                </td>
                <td>
                  <button
                    className="btn btn-error"
                    onClick={() => handleDelete(manufacturer.id)}
                  >
                    Remove
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  )
}

export default AllManufacturers
