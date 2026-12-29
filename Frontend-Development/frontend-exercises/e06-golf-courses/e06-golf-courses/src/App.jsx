import { useEffect, useState } from "react";
import axios from "axios";
import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import MarkerClusterGroup from "react-leaflet-cluster";
import L from "leaflet";
import "./App.css";

const defaultIcon = L.icon({
  iconUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png",
  shadowUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",
  iconSize: [25, 41],
  iconAnchor: [12, 41]
});

L.Marker.prototype.options.icon = defaultIcon;

export default function App() {
  const [courses, setCourses] = useState([]);

  useEffect(() => {
    axios.get("/golf_courses.json").then((res) => {
      setCourses(res.data.courses || []);
    });
  }, []);

  const createClusterIcon = (cluster) => {
    const count = cluster.getChildCount();
    return L.divIcon({
      html: `<div class="cluster-badge">${count}</div>`,
      className: "custom-cluster-icon",
      iconSize: L.point(44, 44, true)
    });
  };

  return (
    <div className="app-root">
      <header className="app-header">Golf Courses in Finland</header>

      <div className="map-wrapper">
        <MapContainer center={[62.5, 25]} zoom={6} minZoom={3}>
          <TileLayer
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            attribution="&copy; OpenStreetMap contributors"
          />

          <MarkerClusterGroup
            chunkedLoading
            iconCreateFunction={createClusterIcon}
            showCoverageOnHover={false}
          >
            {courses.map((c, i) => (
              <Marker key={i} position={[c.lat, c.lng]}>
                <Popup>
                  <h3>{c.course}</h3>
                  <p>{c.address}</p>
                  <p>{c.phone}</p>
                  <p>{c.email}</p>
                  <a href={c.web} target="_blank" rel="noreferrer">
                    {c.web}
                  </a>
                  <p style={{ marginTop: 10 }}>{c.text}</p>
                </Popup>
              </Marker>
            ))}
          </MarkerClusterGroup>
        </MapContainer>
      </div>
    </div>
  );
}
