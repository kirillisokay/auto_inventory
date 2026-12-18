function DealerForm({ dealer, onSubmit, onClose }) {
  const isEditing = Boolean(dealer);

  const handleSubmit = (e) => {
    e.preventDefault();

    const formData = new FormData(e.currentTarget);
    const values = Object.fromEntries(formData);

    onSubmit(values);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {!dealer ?
        <input
          name="name"
          defaultValue={''}
          placeholder="Dealer's name"
          className="input w-full"
          required
        /> : null
      }

      <input
        name="city"
        defaultValue={dealer?.city ?? ''}
        placeholder="City"
        className="input w-full"
        required
      />

      <input
        name="country"
        defaultValue={dealer?.country ?? ''}
        placeholder="Country"
        className="input w-full"
        required
      />

      <input
        name="employees_count"
        type="number"
        placeholder="Employees count"
        min="0"
        defaultValue={dealer?.employees_count ?? ''}
        className="input w-full"
        required
      />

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

export default DealerForm;
