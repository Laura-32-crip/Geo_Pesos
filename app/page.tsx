'use client';

import { useEffect, useState } from 'react';

export default function Home() {
  const [data, setData] = useState([]);

  useEffect(() => {
    fetch('/api/sheets')
      .then((res) => res.json())
      .then((json) => setData(json.data || []))
      .catch(console.error);
  }, []);

  return (
    <main
      style={{
        fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
        background: '#def3f6',
        minHeight: '100vh',
        padding: '2rem',
        color: '#034d5f',
        textAlign: 'center',
      }}
    >
      <h1 style={{ fontSize: '3rem', marginBottom: '0.5rem' }}>
        4°1 Geografía
      </h1>

      <img
        src="https://upload.wikimedia.org/wikipedia/commons/thumb/9/97/The_Earth_seen_from_Apollo_17.jpg/240px-The_Earth_seen_from_Apollo_17.jpg"
        alt="Planeta Tierra"
        style={{ width: '150px', borderRadius: '50%', marginBottom: '2rem' }}
      />

      <ul
        style={{
          listStyle: 'none',
          padding: 0,
          maxWidth: '700px',
          margin: '0 auto',
          textAlign: 'left',
          background: '#e0f7fa',
          borderRadius: '10px',
          boxShadow: '0 0 10px rgba(0,0,0,0.1)',
        }}
      >
        {data.length === 0 ? (
          <li style={{ padding: '1rem' }}>Cargando datos...</li>
        ) : (
          data.map((item, i) => (
            <li
              key={i}
              style={{ padding: '1rem', borderBottom: '1px solid #b2ebf2' }}
            >
              {Object.entries(item).map(([key, value]) => (
                <div key={key}>
                  <strong>{key}:</strong> {value}
                </div>
              ))}
            </li>
          ))
        )}
      </ul>
    </main>
  );
}
