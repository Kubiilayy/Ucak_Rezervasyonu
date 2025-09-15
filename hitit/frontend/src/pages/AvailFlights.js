import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useLocation, useNavigate } from 'react-router-dom';

const AvailFlights = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const searchParams = location.state;
  const [flights, setFlights] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selected, setSelected] = useState(null); // Seçilen uçuş-cabin
  const { tripType, departurePort, arrivalPort, departureDate, returnDate, adultCount, childCount, infantCount } = searchParams || {};
  const [step, setStep] = useState('DEPARTURE'); // 'DEPARTURE' veya 'RETURN'
  const [departureFlight, setDepartureFlight] = useState(null);
  const [returnFlight, setReturnFlight] = useState(null);

  useEffect(() => {
    if (!searchParams) return;
    if (step === 'DEPARTURE') {
      axios.get('http://localhost:8081/api/flights/search', {
        params: {
          departurePortCode: departurePort,
          arrivalPortCode: arrivalPort,
          departureDate: departureDate
        }
      })
        .then(res => setFlights(res.data))
        .catch(() => setFlights([]))
        .finally(() => setLoading(false));
    } else if (step === 'RETURN') {
      axios.get('http://localhost:8081/api/flights/search', {
        params: {
          departurePortCode: arrivalPort,
          arrivalPortCode: departurePort,
          departureDate: returnDate
        }
      })
        .then(res => setFlights(res.data))
        .catch(() => setFlights([]))
        .finally(() => setLoading(false));
    }
  }, [searchParams, step, departurePort, arrivalPort, departureDate, returnDate]);

  const handleSelect = (flight) => {
    setSelected(flight);
  };

  const handleContinue = () => {
    if (tripType === 'ROUND_TRIP' && step === 'DEPARTURE') {
      setStep('RETURN');
      setDepartureFlight(selected);
      setSelected(null);
      setLoading(true);
      return;
    }
    // PassengerInfo'ya yönlendir
    navigate('/passenger-info', {
      state: {
        flight: tripType === 'ROUND_TRIP' ? departureFlight : selected,
        returnFlight: tripType === 'ROUND_TRIP' ? selected : null,
        adultCount,
        childCount,
        infantCount
      }
    });
  };

  if (!searchParams) {
    return <div>Arama parametreleri eksik. Lütfen önce port seçin.</div>;
  }

  return (
    <div style={{ maxWidth: 700, margin: '40px auto', padding: 32, border: '1px solid #ccc', borderRadius: 12, background: '#fff' }}>
      <h2>Uygun Uçuşlar {tripType === 'ROUND_TRIP' ? (step === 'DEPARTURE' ? '(Gidiş)' : '(Dönüş)') : ''}</h2>
      {loading ? <div>Yükleniyor...</div> : (
        flights.length === 0 ? <div>Uygun uçuş bulunamadı.</div> : (
          <table style={{ width: '100%', borderCollapse: 'collapse', marginBottom: 24 }}>
            <thead>
              <tr>
                <th>Uçuş No</th>
                <th>Kalkış</th>
                <th>Varış</th>
                <th>Tarih</th>
                <th>Kabin</th>
                <th>Fiyat</th>
                <th>Seç</th>
              </tr>
            </thead>
            <tbody>
              {flights.map(flight => (
                <tr key={flight.id} style={{ background: selected && selected.id === flight.id ? '#e0ffe0' : undefined }}>
                  <td>{flight.flightNo}</td>
                  <td>{flight.fromPort}</td>
                  <td>{flight.toPort}</td>
                  <td>{flight.date}</td>
                  <td>{flight.cabin}</td>
                  <td>{flight.price} USD</td>
                  <td>
                    <input
                      type="radio"
                      name="selectedFlight"
                      checked={!!(selected && selected.id === flight.id)}
                      onChange={() => handleSelect(flight)}
                    />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )
      )}
      <button
        onClick={handleContinue}
        disabled={!selected}
        style={{ width: '100%', padding: 10, fontWeight: 'bold', background: selected ? '#4caf50' : '#ccc', color: '#fff', border: 'none', borderRadius: 6 }}
      >
        Devam Et
      </button>
    </div>
  );
};

export default AvailFlights; 