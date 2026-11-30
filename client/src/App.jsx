import { useState, useEffect } from 'react';
import axios from 'axios';
import { Routes, Route, useNavigate } from 'react-router-dom';
import './App.css';
import Navbar from './components/Navbar';
import Home from './components/Home';
import BootList from './components/BootList';
import BootForm from './components/BootForm';

function App() {
    const navigate = useNavigate();
  const [boots, setBoots] = useState([]);
  const [editingId, setEditingId] = useState(null);
  const [newBoot, setNewBoot] = useState({
    name: '',
    brand: '',
    price: '',
    surface: '',
    colour: '',
    image: '',
    description: ''
});

 useEffect(() => {
    axios.get('http://localhost:4000/api/boots')
        .then(response => setBoots(response.data))
        .catch(error => console.log(error));
}, []);

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this boot?')) {
        return;
    }

    try {
        await axios.delete(`http://localhost:4000/api/boots/${id}`);

        setBoots(previousBoots =>
            previousBoots.filter(boot => boot._id !== id)
        );
    } catch (error) {
        alert(error.message);
    }
};

  const handleEdit = (boot) => {
    navigate('/add');
    setEditingId(boot._id);

    setNewBoot({
        name: boot.name,
        brand: boot.brand,
        price: boot.price,
        surface: boot.surface,
        colour: boot.colour || '',
        image: boot.image || '',
        description: boot.description || ''
    });
};

  const handleChange = (e) => {
    setNewBoot({
        ...newBoot,
        [e.target.name]: e.target.value
    });
};

const handleSubmit = async (e) => {
    e.preventDefault();

    try {
     let response;

if (editingId) {
    response = await axios.put(
        `http://localhost:4000/api/boots/${editingId}`,
        newBoot
    );
} else {
    response = await axios.post(
        'http://localhost:4000/api/boots',
        newBoot
    );
}

const savedBoot = response.data;
       if (editingId) {
    setBoots(previousBoots =>
        previousBoots.map(boot =>
            boot._id === editingId ? savedBoot : boot
        )
    );
} else {
    setBoots(previousBoots => [...previousBoots, savedBoot]);
}

setEditingId(null);

        setNewBoot({
            name: '',
            brand: '',
            price: '',
            surface: '',
            colour: '',
            image: '',
            description: ''
        });
navigate('/boots');
    } catch (error) {
        alert(error.message);
    }
};

  return (
    <div>
<Navbar />

<Routes>
   <Route path="/" element={<Home />} />


   <Route path="/add" element={
    <BootForm
        editingId={editingId}
        newBoot={newBoot}
        handleChange={handleChange}
        handleSubmit={handleSubmit}
    />
} />


   <Route path="/boots" element={
    <BootList
        boots={boots}
        handleEdit={handleEdit}
        handleDelete={handleDelete}
    />
} />
</Routes>
    </div>
  );
}

export default App;