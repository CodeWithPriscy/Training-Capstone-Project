import 'leaflet/dist/leaflet.css';
import '../App.css';
import { useState, useEffect } from 'react';
import { MapContainer, GeoJSON, TileLayer, Marker, Popup } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';

import L from 'leaflet'; 

const markerIcon = new L.Icon({
  iconUrl: "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png",
  iconRetinaUrl: "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png",
  shadowUrl: "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png",
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
  shadowSize: [41, 41] 
});

const MapView = ({ incidents }) => {
  const [geoJsonData, setGeoJsonData] = useState(null);
  const [regionStatus, setRegionStatus] = useState({});

  const MOCK_AREA_COORDINATES = {
    // Chennai Areas
    'T.Nagar': [13.0423, 80.2444],
    'Anna Nagar': [13.0848, 80.2078],
    'Porur': [13.04, 80.16],
    'Mylapore': [13.04, 80.27],
    'Nanmangalam': [12.94, 80.18],
    'Kovilambakkam': [12.95, 80.13],
    'Medavakkam': [12.92, 80.19],
    'Chrompet': [12.95, 80.15],
    'Keelkattalai': [12.96, 80.19],
    'Madipakkam': [12.96, 80.2],
    'Nanganallur': [12.98, 80.19],
    'Mount Road': [13.07, 80.27],
    // Coimbatore Areas
    'Gandhipuram': [11.08, 77.0],
    'R.S.Puram': [11.01, 76.95],
    'Saibaba Colony': [11.02, 76.94], // Approximate
    'Peelamedu': [11.03, 77.02],
    'Racecourse': [11.0, 76.96], // Approximate
    'Avinashi Road': [11.02, 77.0], // Approximate
    'Singanallur': [10.99, 77.01], // Approximate
    'Ettimadai': [10.90, 76.84],
    'Kovaipudur': [10.94, 76.93],
    // Madurai Areas
    'Avaniyapuram': [9.8970, 78.1065],
    'Silaiman': [9.86, 78.23], // Approximate
    'Manthikulam': [10.03, 78.16],
    'Thuvariman': [9.93, 77.99], // Approximate
    'Surya Nagar': [9.91, 78.14], // Approximate
    'Chinthamani': [9.89, 78.14],
    'Harveypatti': [9.88, 78.06],
    'Peraiyur': [9.74, 77.79],
    'Achampattu': [9.94, 78.08],
  };

  useEffect(() => {
    // Determine overall region status for GeoJSON coloring
    const newStatus = {};
    const regions = ['Chennai', 'Coimbatore', 'Madurai'];
    regions.forEach(region => {
      const hasPendingIncident = incidents.some(incident => incident.region === region && incident.status !== 'completed');
      newStatus[region] = hasPendingIncident ? 'down' : 'up';
    });
    setRegionStatus(newStatus);

    // Fetch GeoJSON data for all regions
    const fetchGeoJSON = async () => {
      try {
        const [chennai, coimbatore, madurai] = await Promise.all([
          fetch('/data/chennai.geojson').then(res => res.json()),
          fetch('/data/coimbatore.geojson').then(res => res.json()),
          fetch('/data/madurai.geojson').then(res => res.json()),
        ]);
        const combinedGeoJSON = {
          type: 'FeatureCollection',
          features: [
            ...chennai.features.map(f => ({ ...f, properties: { ...f.properties, name: 'Chennai' } })),
            ...coimbatore.features.map(f => ({ ...f, properties: { ...f.properties, name: 'Coimbatore' } })),
            ...madurai.features.map(f => ({ ...f, properties: { ...f.properties, name: 'Madurai' } }))
          ]
        };
        setGeoJsonData(combinedGeoJSON);
      } catch (error) {
        console.error('Error fetching GeoJSON data:', error);
      }
    };
    fetchGeoJSON();
  }, [incidents]);

  // Style function for GeoJSON polygons
  const styleFeature = (feature) => {
    const region = feature.properties.name;
    const isDown = regionStatus[region] === 'down';
    return {
      fillColor: isDown ? '#ef4444' : '#22c55e',
      weight: 2,
      opacity: 1,
      color: 'white',
      dashArray: '3',
      fillOpacity: 0.7
    };
  };

  // Popup logic for GeoJSON polygons
  const onEachFeature = (feature, layer) => {
    if (feature.properties && feature.properties.name) {
      const statusText = regionStatus[feature.properties.name];
      layer.bindPopup(`<b>${feature.properties.name}</b><br/>Status: ${statusText === 'up' ? '🟢 UP' : '🔴 DOWN'}`);
    }
  };

  return (
    <div className="bg-white p-6 rounded-xl shadow-lg h-full flex flex-col">
      <h2 className="text-2xl font-bold text-gray-800 mb-4">Network Outage Map</h2>
      {geoJsonData ? (
        <MapContainer
          center={[10.7905, 78.7047]}
          zoom={8}
          className="w-full h-full rounded-lg"
          maxZoom={12}
          minZoom={7}
        >
          <TileLayer
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          />
          <GeoJSON
            data={geoJsonData}
            style={styleFeature}
            onEachFeature={onEachFeature}
          />
          {incidents.map((incident) => {
            if (incident.status !== 'completed' && MOCK_AREA_COORDINATES[incident.area]) {
              return (
                <Marker key={incident.incId} position={MOCK_AREA_COORDINATES[incident.area]} icon={markerIcon}>
                  <Popup>
                    <b>Area:</b> {incident.area}<br/>
                    <b>Status:</b> {incident.status}
                  </Popup>
                </Marker>
              );
            }
            return null;
          })}
        </MapContainer>
      ) : (
        <div className="flex-grow flex items-center justify-center text-gray-500">
          Loading map data...
        </div>
      )}
    </div>
  );
};
export default MapView;