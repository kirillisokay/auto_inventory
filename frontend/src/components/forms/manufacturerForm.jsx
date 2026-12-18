function ManufacturerForm({ manufacturer, onSubmit, onClose, dealers }) {
  const isEditing = Boolean(manufacturer);

  const handleSubmit = (e) => {
    e.preventDefault();

    const formData = new FormData(e.currentTarget);
    const values = Object.fromEntries(formData);

    onSubmit(values);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4 w-full">
      <input
        name="name"
        defaultValue={manufacturer?.name ?? ""}
        placeholder="Manufacturer's name"
        className="input w-full"
        required
      />

      {/* { manufacturer ?
        <select
          name="dealer_id"
          defaultValue={manufacturer?.dealer_id ?? ""}
          className="select w-full"
          required
        >
          <option value="" disabled>
            Select dealer
          </option>

          {dealers?.map((dealer) => (
            <option key={dealer.id} value={dealer.id}>
              {dealer.name}
            </option>
          ))}
        </select> : null
      }*/}

      <div className="modal-action">
        <button type="button" className="btn btn-secondary" onClick={onClose}>
          Cancel
        </button>

        <button type="submit" className="btn btn-primary">
          {isEditing ? "Update" : "Create"}
        </button>
      </div>
    </form>
  );
}

export default ManufacturerForm;
