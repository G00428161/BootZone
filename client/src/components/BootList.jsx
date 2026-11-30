import { useState } from 'react';

function BootList({ boots, handleEdit, handleDelete }) {
    const [search, setSearch] = useState('');
    const [brand, setBrand] = useState('');
    const [surface, setSurface] = useState('');
 
    const filteredBoots = boots.filter(boot =>
    boot.name.toLowerCase().includes(search.toLowerCase()) &&
    (brand === '' || boot.brand.toLowerCase() === brand.toLowerCase()) &&
    (surface === '' || boot.surface.toLowerCase() === surface.toLowerCase())
);

    return (
        <div>
            <h2 id="boots">Football Boots</h2>
<input
    type="text"
    placeholder="Search football boots..."
    value={search}
    onChange={e => setSearch(e.target.value)}
    className="search-bar"
/>

<select
    value={brand}
    onChange={e => setBrand(e.target.value)}
    className="brand-filter"
>
    <option value="">All Brands</option>
    <option value="Adidas">Adidas</option>
    <option value="Nike">Nike</option>
    <option value="Puma">Puma</option>
    <option value="Mizuno">Mizuno</option>
    <option value="New Balance">New Balance</option>
</select>

<select
    value={surface}
    onChange={e => setSurface(e.target.value)}
    className="surface-filter"
>
    <option value="">All Surfaces</option>
    <option value="FG">Firm Ground</option>
    <option value="AG">Artificial Grass</option>
    <option value="MG">Multi Ground</option>
    <option value="SG">Soft Ground</option>
    <option value="TF">Turf</option>
</select>

{filteredBoots.length === 0 && (
    <p>No football boots found.</p>
)}
            <div className="boots-grid">
              {filteredBoots.map(boot => (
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