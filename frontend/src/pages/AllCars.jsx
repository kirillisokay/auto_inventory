import useFetch from "../hooks/fetcher"
import Loader from "../components/loader"
import { useState } from 'react'
import Modal from "../components/modal";
import CarForm from "../components/forms/carForm";

function AllCars() {
  const [modal, setModal] = useState(null);
  const [filters, setFilters] = useState({
    color: '',
    size: '',
    fuel_type: ''
  })

  const handleFilterChange = (e) => {
    const { name, value } = e.target;

    setFilters(prev => ({
      ...prev,
      [name]: value
    }))
  }

  const params = new URLSearchParams(filters).toString();
  const { data:cars, loading, error, fetchData: fetchCars } = useFetch(
    `/api/cars?${params}`
  );
  const { data: filterOptions } = useFetch('/api/cars/filters');
  const { data: dealers } = useFetch('/api/dealers')
  const { data: manufacturers } = useFetch('/api/manufacturers')

  const {
    fetchData: deleteCar,
  } = useFetch("/api/cars/", {
    method: "DELETE",
    immediate: false,
  });

  const { fetchData: saveCar } = useFetch("/api/cars", {
    immediate: false,
  });

  const handleDelete = async (id) => {
    const result = await deleteCar({}, `/api/cars/${id}`);

    if (result !== null) {
      await fetchCars();
    }
  };

  const handleSave = async (values) => {
    const id = modal.car?.id;

    const result = await saveCar(
      {
        method: id ? "PUT" : "POST",
        body: JSON.stringify(values),
      },
      id ? `/api/cars/${id}` : "/api/cars",
    );

    if (result !== null) {
      handleClose();
      await fetchCars();
    }
  };

  const handleEdit = (car) => {
    setModal({ car });
  };

  const handleCreate = () => {
    setModal({ car: null });
  };

  const handleClose = () => {
    setModal(null)
  }

  if (loading && !cars) {
    return <Loader />;
  }

  if (error) {
    return <h1>Something went wrong</h1>;
  }

  return (
    <>
      {modal && (
        <Modal
          title={modal.car ? "Edit car" : "Create car"}
          onClose={handleClose}
        >
          <CarForm
            car={modal.car}
            onSubmit={handleSave}
            onClose={handleClose}
            dealers={dealers}
            manufacturers={manufacturers}
          />
        </Modal>
      )}
      <button
        className="btn btn-primary ml-auto p-2 mb-4 block"
        onClick={() => handleCreate()}
      >
        Add new Car
      </button>
      <div className="overflow-x-auto rounded-box border border-base-content/5 bg-base-100">
        <div className="flex gap-x-4 justify-between">
          <select
            className="select select-bordered"
            name="color"
            value={filters.color}
            onChange={handleFilterChange}
          >
            <option value="">All colors</option>

            {filterOptions?.colors?.map(color => (
              <option key={color} value={color}>
                {color}
              </option>
            ))}
          </select>
          <select
            className="select select-bordered"
            name="size"
            value={filters.size}
            onChange={handleFilterChange}
          >
            <option value="">All sizes</option>

            {filterOptions?.sizes?.map(size => (
              <option key={size} value={size}>
                {size}
              </option>
            ))}
          </select>
          <select
            className="select select-bordered"
            name="fuel_type"
            value={filters.fuel_type}
            onChange={handleFilterChange}
          >
            <option value="">All fuel types</option>

            {filterOptions?.fuel_types?.map(fuel_types => (
              <option key={fuel_types} value={fuel_types}>
                {fuel_types}
              </option>
            ))}
          </select>
        </div>
        <table className="table">
          <thead>
            <tr>
              <th>Model</th>
              <th>Color</th>
              <th>Fuel Type</th>
              <th>Size</th>
            </tr>
          </thead>
          <tbody>
            {cars?.map((car) => (
              <tr key={car.id}>
                <td>{car.model}</td>
                <td>{car.color}</td>
                <td>{car.fuel_type}</td>
                <td>{car.size}</td>
                <td>
                  <button
                    className="btn btn-primary"
                    onClick={() => handleEdit(car)}
                  >
                    Edit
                  </button>
                </td>
                <td>
                  <button
                    className="btn btn-error"
                    onClick={() => handleDelete(car.id)}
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

export default AllCars
