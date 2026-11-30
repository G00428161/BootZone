function BootForm({ editingId, newBoot, handleChange, handleSubmit }) {
    return (
        <div>
            <h2 id="add-boot">
                {editingId ? 'Edit Football Boot' : 'Add a Football Boot'}
            </h2>

            <form onSubmit={handleSubmit}>
                <input
                    type="text"
                    name="name"
                    placeholder="Boot Name"
                    value={newBoot.name}
                    onChange={handleChange}
                    required
                />

                <input
                    type="text"
                    name="brand"
                    placeholder="Brand"
                    value={newBoot.brand}
                    onChange={handleChange}
                    required
                />

                <input
                    type="number"
                    name="price"
                    placeholder="Price"
                    value={newBoot.price}
                    onChange={handleChange}
                    step="0.01"
                    min="0"
                    required
                />

                <input
                    type="text"
                    name="surface"
                    placeholder="Surface Type"
                    value={newBoot.surface}
                    onChange={handleChange}
                    required
                />

                <input
                    type="text"
                    name="colour"
                    placeholder="Colour"
                    value={newBoot.colour}
                    onChange={handleChange}
                />

                <input
                    type="text"
                    name="image"
                    placeholder="Image URL"
                    value={newBoot.image}
                    onChange={handleChange}
                />

                <textarea
                    name="description"
                    placeholder="Description"
                    value={newBoot.description}
                    onChange={handleChange}
                />

                <button type="submit">
                    {editingId ? 'Update Boot' : 'Add Boot'}
                </button>
            </form>
        </div>
    );
}

export default BootForm;