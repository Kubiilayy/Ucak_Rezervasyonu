import React, { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import axios from 'axios';

function generatePNR() {
  // 8 haneli daha rastgele PNR
  return Math.random().toString(36).substring(2, 10).toUpperCase() + Date.now().toString(36).toUpperCase();
}

function generateTicketNo() {
  return Math.random().toString(36).substring(2, 10).toUpperCase() + Date.now().toString(36).toUpperCase();
}

const Payment = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { flight, returnFlight, passengers, adultCount, childCount, infantCount } = location.state || {};
  const [paymentType, setPaymentType] = useState('cash');
  const [pnr] = useState(generatePNR());
  const [error, setError] = useState('');

  const totalPayment =
    (flight && flight.price ? flight.price : 0) +
    (returnFlight && returnFlight.price ? returnFlight.price : 0);

  const handleBuy = async () => {
    setError('');
    try {
      // Her yolcuya ayrı ticketNo üret
      const passengersWithTicketNo = passengers.map(p => ({
        ...p,
        ticketNo: generateTicketNo()
      }));
      const reservationData = {
        pnr, // rezervasyonun ana pnr'ı
        flightNo: flight.flightNo,
        passengerName: passengers && passengers.length > 0 ? `${passengers[0].firstName} ${passengers[0].lastName}` : '',
        status: 'TICKETED',
        totalPayment,
        departurePort: flight.fromPort,
        arrivalPort: flight.toPort,
        departureDate: flight.date,
        cabin: flight.cabin,
        price: flight.price,
        passengers: passengersWithTicketNo
      };
      await axios.post('http://localhost:8081/api/reservations', reservationData);
      navigate('/reservation-info', {
        state: {
          pnr,
          flight,
          returnFlight,
          passengers,
          paymentType,
          totalPayment
        }
      });
    } catch (err) {
      setError('Rezervasyon kaydedilemedi!');
    }
  };

  if (!flight || !passengers) return <div>Eksik bilgi. Lütfen önce yolcu ve uçuş seçin.</div>;

  return (
    <div style={{ maxWidth: 600, margin: '40px auto', padding: 32, border: '1px solid #ccc', borderRadius: 12, background: '#fff' }}>
      <h2>Ödeme Özeti</h2>
      <div style={{ marginBottom: 16 }}><b>PNR NO:</b> {pnr}</div>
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
      <div style={{ marginBottom: 16 }}>
        <b>Yolcu Bilgileri:</b><br />
        {passengers.map((p, idx) => (
          <div key={idx} style={{ marginBottom: 4 }}>
            {p.firstName} {p.lastName} | {p.birthDate} | {p.gender}
          </div>
        ))}
      </div>
      <div style={{ marginBottom: 16 }}>
        <b>Toplam Ödeme:</b> {totalPayment} USD
      </div>
      <div style={{ marginBottom: 16 }}>
        <label><input type="radio" checked readOnly /> Nakit</label>
      </div>
      {error && <div style={{ color: 'red', marginBottom: 16 }}>{error}</div>}
      <button onClick={handleBuy} style={{ width: '100%', padding: 10, fontWeight: 'bold', background: '#4caf50', color: '#fff', border: 'none', borderRadius: 6 }}>Satın Al</button>
    </div>
  );
};

export default Payment;