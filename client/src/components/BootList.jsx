function BootList({ boots, handleEdit, handleDelete }) {
    return (
        <div>
            <h2 id="boots">Football Boots</h2>

            <div className="boots-grid">
                {boots.map(boot => (
                    <div key={boot._id} className="boot-card">
                        {boot.image && (
                            <img
                                src={boot.image}
                                alt={boot.name}
                                className="boot-image"
                            />
                        )}

                        <h3>{boot.name}</h3>
                        <p>Brand: {boot.brand}</p>
                        <p>Price: €{boot.price}</p>
                        <p>Surface: {boot.surface}</p>
                        <p>Colour: {boot.colour}</p>
                        <p>{boot.description}</p>

                        <button onClick={() => handleEdit(boot)}>
                            Edit
                        </button>

                        <button onClick={() => handleDelete(boot._id)}>
                            Delete
                        </button>
                    </div>
                ))}
            </div>
        </div>
    );
}

export default BootList;