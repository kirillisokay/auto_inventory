import useFetch from "../hooks/fetcher";
import Loader from "../components/loader";
import Modal from "../components/modal";
import DealerForm from "../components/forms/dealerForm";
import { useState } from "react";

function AllDealers() {
  const [modal, setModal] = useState(null);
  const [filters, setFilters] = useState({
    cities: '',
    countries: ''
  })

  const params = new URLSearchParams(filters).toString();
  const { data:dealers, loading, error, fetchData: fetchDealers } = useFetch(
    `/api/dealers?${params}`
  );
  const { data: filterOptions } = useFetch('/api/dealers/filters');

  const handleFilterChange = (e) => {
    const { name, value } = e.target;

    setFilters(prev => ({
      ...prev,
      [name]: value
    }))
  }

  const {
    fetchData: deleteDealer,
    loading: deleting,
    error: deleteError,
  } = useFetch("/api/dealers/", {
    method: "DELETE",
    immediate: false,
  });

  const { fetchData: saveDealer } = useFetch("/api/dealers", {
    immediate: false,
  });

  const handleDelete = async (id) => {
    const result = await deleteDealer({}, `/api/dealers/${id}`);

    if (result !== null) {
      await fetchDealers();
    }
  };

  const handleSave = async (values) => {
    const id = modal.dealer?.id;

    const result = await saveDealer(
      {
        method: id ? "PUT" : "POST",
        body: JSON.stringify(values),
      },
      id ? `/api/dealers/${id}` : "/api/dealers",
    );

    if (result !== null) {
      handleClose();
      await fetchDealers();
    }
  };

  const handleEdit = (dealer) => {
    setModal({ dealer });
  };

  const handleCreate = () => {
    setModal({ dealer: null });
  };

  const handleClose = () => {
    setModal(null)
  }

  if (loading || deleting) {
    return <Loader />;
  }

  if (error || deleteError) {
    return <h1>Something get wrong</h1>;
  }

  return (
    <>
      {modal && (
        <Modal
          title={modal.dealer ? "Edit dealer" : "Create dealer"}
          onClose={handleClose}
        >
          <DealerForm
            dealer={modal.dealer}
            onSubmit={handleSave}
            onClose={handleClose}
          />
        </Modal>
      )}
      <button
        className="btn btn-primary ml-auto p-2 mb-4 block"
        onClick={() => handleCreate()}
      >
        Add new Dealer
      </button>
      <div className="overflow-x-auto rounded-box border border-base-content/5 bg-base-100">
        <div className="flex justify-between">
          <select
            className="select select-bordered"
            name="city"
            value={filters.city}
            onChange={handleFilterChange}
          >
            <option value="">All cities</option>
            {filterOptions?.cities?.map(city => (
              <option key={city} value={city}>
                {city}
              </option>
            ))}
          </select>
          <select
            className="select select-bordered"
            name="country"
            value={filters.country}
            onChange={handleFilterChange}
          >
            <option value="">All countries</option>

            {filterOptions?.countries?.map(country => (
              <option key={country} value={country}>
                {country}
              </option>
            ))}
          </select>
        </div>
        <table className="table">
          <thead>
            <tr>
              <th>Name</th>
              <th>City</th>
              <th>Country</th>
              <th>Employees</th>
            </tr>
          </thead>
          <tbody>
            {dealers?.map((dealer) => (
              <tr key={dealer.id}>
                <td>{dealer.name}</td>
                <td>{dealer.city}</td>
                <td>{dealer.country}</td>
                <td>{dealer.employees_count}</td>
                <td>
                  <button
                    className="btn btn-primary"
                    onClick={() => handleEdit(dealer)}
                  >
                    Edit
                  </button>
                </td>
                <td>
                  <button
                    className="btn btn-error"
                    onClick={() => handleDelete(dealer.id)}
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
  );
}

export default AllDealers;
