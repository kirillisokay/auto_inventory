function CarForm({ car, onSubmit, onClose, dealers, manufacturers }) {
  const isEditing = Boolean(car);

  const handleSubmit = (e) => {
    e.preventDefault();

    const formData = new FormData(e.currentTarget);
    const values = Object.fromEntries(formData);

    onSubmit(values);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {!car ?
        <input
          name="model"
          defaultValue={''}
          placeholder="Car's model"
          className="input w-full"
          required
        /> : null
      }

      <input
        name="size"
        defaultValue={car?.size ?? ''}
        placeholder="Size"
        className="input w-full"
        required
      />

      <input
        name="color"
        defaultValue={car?.color ?? ''}
        placeholder="Color"
        className="input w-full"
        required
      />

      <input
        name="fuel_type"
        type="string"
        placeholder="Fuel type"
        defaultValue={car?.fuel_type ?? ''}
        className="input w-full"
        required
      />

      <select
        name="manufacturer_id"
        defaultValue={car?.manufacturer_id ?? ''}
        className="select w-full"
        required
      >
        <option value="" disabled>Select manufacturer</option>

        {manufacturers?.map(manufacturer => (
          <option key={manufacturer.id} value={manufacturer.id}>
            {manufacturer.name}
          </option>
        ))}
      </select>

      <select
        name="dealer_id"
        defaultValue={car?.dealer_id ?? ''}
        className="select w-full"
        required
      >
        <option value="" disabled>Select dealer</option>

        {dealers?.map(dealer => (
          <option key={dealer.id} value={dealer.id}>
            {dealer.name}
          </option>
        ))}
      </select>

      <div className="modal-action">
        <button type="button" className="btn btn-secondary" onClick={onClose}>
          Cancel
        </button>

        <button type="submit" className="btn btn-primary">
          {isEditing ? 'Update' : 'Create'}
        </button>
      </div>
    </form>
  );
}

export default CarForm;
