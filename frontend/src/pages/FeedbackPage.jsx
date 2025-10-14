import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import axios from '../utils/api';

export default function FeedbackPage(){
  const { slug } = useParams();
  const [business, setBusiness] = useState(null);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    const load = async () => {
      try {
        const res = await axios.get('/business/slug/' + slug);
        setBusiness(res.data);
      } catch (err) {
        console.error(err);
      }
    };
    load();
  }, [slug]);

  const send = async (rating) => {
    try {
      await axios.post('/feedback/' + business.id, { rating });
      setSubmitted(true);
    } catch (err) {
      console.error(err);
      alert('Error al enviar feedback');
    }
  };

  if (!business) return <div style={{padding:20}}>Cargando...</div>;
  if (submitted) return <div style={{padding:20}}>¡Gracias por tu opinión!</div>;

  return (
    <div style={{display:'flex', flexDirection:'column', alignItems:'center', marginTop:60}}>
      <h1 style={{margin: '0 20px', textAlign: 'center'}}>¿Cómo fue tu experiencia en {business.name}?</h1>
      <div style={{display: 'flex', gap: '20px', marginTop: '30px'}}>
        <div 
          onClick={() => send(1)}
          style={{
            width: '100px',
            height: '100px',
            fontSize: '60px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            cursor: 'pointer',
            borderRadius: '12px',
            backgroundColor: '#f8f9fa',
            transition: 'all 0.2s ease',
            userSelect: 'none',
            ':hover': {
              transform: 'scale(1.1)',
              backgroundColor: '#e9ecef'
            }
          }}
        >
          😞
        </div>
        <div 
          onClick={() => send(2)}
          style={{
            width: '100px',
            height: '100px',
            fontSize: '60px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            cursor: 'pointer',
            borderRadius: '12px',
            backgroundColor: '#f8f9fa',
            transition: 'all 0.2s ease',
            userSelect: 'none',
            ':hover': {
              transform: 'scale(1.1)',
              backgroundColor: '#e9ecef'
            }
          }}
        >
          😐
        </div>
        <div 
          onClick={() => send(3)}
          style={{
            width: '100px',
            height: '100px',
            fontSize: '60px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            cursor: 'pointer',
            borderRadius: '12px',
            backgroundColor: '#f8f9fa',
            transition: 'all 0.2s ease',
            userSelect: 'none',
            ':hover': {
              transform: 'scale(1.1)',
              backgroundColor: '#e9ecef'
            }
          }}
        >
          😊
        </div>
      </div>
    </div>
  );
}
