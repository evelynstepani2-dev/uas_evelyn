import React, { useState, useEffect } from 'react';

function App() {
  const [data, setData] = useState([]);
  const [search, setSearch] = useState('');

  useEffect(() => {
    fetch('https://fakenews.squirro.com/news/sport')
      .then(res => res.json())
      .then(result => setData(result.news))
      .catch(err => console.log(err));
  }, []);

  const filteredData = data.filter(item => 
    item.headline.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="flex flex-col min-h-screen">
      {/* Navbar */}
      <nav className="bg-blue-700 p-4 text-white shadow-md">
        <h1 className="text-2xl font-bold container mx-auto">Portal Berita Sport</h1>
      </nav>

      {/* Main Content */}
      <main className="flex-grow container mx-auto p-4">
        <input 
          type="text" 
          placeholder="Cari berita..." 
          className="w-full p-3 border rounded-lg shadow-sm mb-6 focus:outline-blue-500"
          onChange={(e) => setSearch(e.target.value)}
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredData.map((item, index) => (
            <div key={index} className="bg-white p-5 rounded-xl shadow-lg hover:shadow-2xl transition">
              <h3 className="font-bold text-lg mb-2">{item.headline}</h3>
              <p className="text-gray-600 text-sm">{item.description}</p>
            </div>
          ))}
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-gray-900 text-white p-6 text-center mt-6">
        <p>UAS - Evelyn - 2503312095</p>
      </footer>
    </div>
  );
}

export default App;