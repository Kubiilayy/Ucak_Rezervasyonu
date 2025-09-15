import React, { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';

const PassengerInfo = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { flight, returnFlight, adultCount, childCount, infantCount } = location.state || {};

  const totalPassengers = (adultCount || 0) + (childCount || 0) + (infantCount || 0);
  const passengerTypes = [
    ...Array(adultCount || 0).fill('ADULT'),
    ...Array(childCount || 0).fill('CHILD'),
    ...Array(infantCount || 0).fill('INFANT')
  ];

  const [passengers, setPassengers] = useState(
    passengerTypes.map(type => ({
      firstName: '',
      lastName: '',
      birthDate: '',
      gender: 'Female',
      passportNo: '',
      nationalityNo: '',
      telNo: '',
      email: '',
      type
    }))
  );

  const handleChange = (idx, field, value) => {
    setPassengers(prev => prev.map((p, i) => i === idx ? { ...p, [field]: value } : p));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    navigate('/payment', { state: { flight, returnFlight, passengers } });
  };

  if (!flight) return <div>Uçuş seçilmedi. Lütfen önce uçuş seçin.</div>;

  return (
    <div style={{ maxWidth: 900, margin: '40px auto', padding: 32, border: '1px solid #ccc', borderRadius: 12, background: '#fff' }}>
      <h2>Yolcu Bilgileri</h2>
      <div style={{ marginBottom: 16 }}>
        <b>Gidiş Uçuşu:</b><br />
        {flight.flightNo} {flight.fromPort} - {flight.toPort} {flight.date} <b>Kabin:</b> {flight.cabin}
      </div>
      {returnFlight && (
        <div style={{ marginBottom: 16 }}>
          <b>Dönüş Uçuşu:</b><br />
          {returnFlight.flightNo} {returnFlight.fromPort} - {returnFlight.toPort} {returnFlight.date} <b>Kabin:</b> {returnFlight.cabin}
        </div>
      )}
      <form onSubmit={handleSubmit}>
        {passengers.map((p, idx) => (
          <div key={idx} style={{ marginBottom: 24, borderBottom: '1px solid #eee', paddingBottom: 8, display: 'flex', flexWrap: 'wrap', gap: 16 }}>
            <div style={{ width: '100%' }}><b>{idx + 1}. YOLCU</b></div>
            <div style={{ flex: 1, minWidth: 180 }}>
              <label>Ad</label>
              <input type="text" value={p.firstName} onChange={e => handleChange(idx, 'firstName', e.target.value)} required style={{ width: '100%' }} />
            </div>
            <div style={{ flex: 1, minWidth: 180 }}>
              <label>Soyad</label>
              <input type="text" value={p.lastName} onChange={e => handleChange(idx, 'lastName', e.target.value)} required style={{ width: '100%' }} />
            </div>
            <div style={{ flex: 1, minWidth: 180 }}>
              <label>Doğum Tarihi</label>
              <input type="date" value={p.birthDate} onChange={e => handleChange(idx, 'birthDate', e.target.value)} required style={{ width: '100%' }} />
            </div>
            <div style={{ flex: 1, minWidth: 180 }}>
              <label>Cinsiyet</label>
              <select value={p.gender} onChange={e => handleChange(idx, 'gender', e.target.value)} style={{ width: '100%' }}>
                <option value="Female">Female</option>
                <option value="Male">Male</option>
              </select>
            </div>
            <div style={{ flex: 1, minWidth: 180 }}>
              <label>Pasaport No</label>
              <input type="text" value={p.passportNo} onChange={e => handleChange(idx, 'passportNo', e.target.value)} style={{ width: '100%' }} />
            </div>
            <div style={{ flex: 1, minWidth: 180 }}>
              <label>Uyruk No</label>
              <input type="text" value={p.nationalityNo} onChange={e => handleChange(idx, 'nationalityNo', e.target.value)} style={{ width: '100%' }} />
            </div>
            <div style={{ flex: 1, minWidth: 180 }}>
              <label>Tel No</label>
              <input type="text" value={p.telNo} onChange={e => handleChange(idx, 'telNo', e.target.value)} style={{ width: '100%' }} />
            </div>
            <div style={{ flex: 1, minWidth: 180 }}>
              <label>Email</label>
              <input type="email" value={p.email} onChange={e => handleChange(idx, 'email', e.target.value)} style={{ width: '100%' }} />
            </div>
            <div style={{ flex: 1, minWidth: 180 }}>
              <label>Yolcu Tipi</label>
              <select value={p.type} onChange={e => handleChange(idx, 'type', e.target.value)} style={{ width: '100%' }}>
                <option value="ADULT">Yetişkin</option>
                <option value="CHILD">Çocuk</option>
                <option value="INFANT">Bebek</option>
              </select>
            </div>
          </div>
        ))}
        <button type="submit" style={{ width: '100%', padding: 10, fontWeight: 'bold' }}>Devam Et</button>
      </form>
    </div>
  );
};

export default PassengerInfo; 