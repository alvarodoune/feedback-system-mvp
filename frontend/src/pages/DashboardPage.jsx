import React, { useEffect, useState } from 'react';
import axios from '../utils/api';

export default function DashboardPage(){
  const [stats, setStats] = useState(null);

  useEffect(() => {
    const load = async () => {
      try {
        // demo-local business id is 1 after running prisma migrate + script_createAdmin
        const res = await axios.get('/business/1/stats');
        setStats(res.data);
      } catch (err) {
        console.error(err);
        alert('Error cargando estadísticas (¿estas logueado?)');
      }
    };
    load();
  }, []);

  if (!stats) return <div style={{padding:20}}>Cargando...</div>;
  return (
    <div style={{padding:20}}>
      <h2>Estadísticas</h2>
      <p>Total: {stats.total}</p>
      <p>😊 Felices: {stats.happy}</p>
      <p>😐 Neutros: {stats.neutral}</p>
      <p>😞 Tristes: {stats.sad}</p>
    </div>
  );
}
