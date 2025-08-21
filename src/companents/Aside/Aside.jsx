import React from 'react';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import './Aside.css';
import L from 'leaflet';

// Ikonka muammosini hal qilish uchun
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://unpkg.com/leaflet@1.7.1/dist/images/marker-icon-2x.png',
  iconUrl: 'https://unpkg.com/leaflet@1.7.1/dist/images/marker-icon.png',
  shadowUrl: 'https://unpkg.com/leaflet@1.7.1/dist/images/marker-shadow.png',
});

const MapSection = () => {
  const position = [41.2858, 69.2033];
  
  return (
    <div className='map_section'>
      <MapContainer 
        center={position} 
        zoom={15} 
        scrollWheelZoom={true} // Bu qatorni true qiling yoki o'chiring
        className='map_container'
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        <Marker position={position}>
          <Popup>
            TOSHKENT AVTO DIAGNOSTIKA <br /> Buyuk Ipak Yuli St.
          </Popup>
        </Marker>
      </MapContainer>
    </div>
  );
};

export default MapSection;