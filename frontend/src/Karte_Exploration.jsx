import { MapContainer, TileLayer, GeoJSON } from "react-leaflet";
import "leaflet/dist/leaflet.css";

const gebiete = {
  type: "FeatureCollection",
  features: [
    {
      type: "Feature",
      geometry: {
        type: "Polygon",
        coordinates: [[[8.538947, 47.370233], [8.539215, 47.370273], [8.538936, 47.371039], [8.53863, 47.371879], [8.538453, 47.372373], [8.538405, 47.37315], [8.538383, 47.373735], [8.538405, 47.373848], [8.538099, 47.373811], [8.538099, 47.373753], [8.538115, 47.373045], [8.538147, 47.372395], [8.538244, 47.372108], [8.538587, 47.371148], [8.538614, 47.371018], [8.53871, 47.370785], [8.538796, 47.370633], [8.538947, 47.370233]]]
      },
      properties: {name: "Bahnhofstrasse (Mitte)"}
    },
    {
      type: "Feature",
      geometry: {
        type: "Polygon",
        coordinates: [[[8.539939, 47.367523], [8.540229, 47.367581], [8.540014, 47.368162], [8.539649, 47.369139], [8.539526, 47.369568], [8.539215, 47.369543], [8.539322, 47.369154], [8.539617, 47.368376], [8.539939, 47.367523]]]
      },
      properties: {name: "Bahnhofstrasse (Süd)"}
    },
    {
      type: "Feature",
      geometry: {
        type: "Polygon",
        coordinates: [[[8.538222, 47.374015], [8.538598, 47.374015], [8.538694, 47.374211], [8.538823, 47.374429], [8.538845, 47.374654], [8.539445, 47.375744], [8.539767, 47.376427], [8.540025, 47.376812], [8.539681, 47.376921], [8.539177, 47.375897], [8.538845, 47.375272], [8.538501, 47.374582], [8.538222, 47.374015]]]
      },
      properties: {name: "Bahnhofstrasse (Nord)"}
    },
    {
      type: "Feature",
      geometry: {
        type: "Polygon",
        coordinates: [[[8.537881, 47.374798], [8.537808, 47.374701], [8.537996, 47.374691], [8.53833, 47.375339], [8.538654, 47.375953], [8.538498, 47.375985], [8.538444, 47.375873], [8.538455, 47.375833], [8.538304, 47.375561], [8.537923, 47.374849], [8.537881, 47.374798]]]
      },
      properties: {name: "Lintheschergasse"}
    }
  ]
};


export const KarteExploration = ({ filter, setFilter}) => {
  // "Bahnhofstrasse (Süd)" -> "Süd", "Lintheschergasse" bleibt gleich
  const kurzname = (name) => name.replace("Bahnhofstrasse (", "").replace(")", "");

  const onEachFeature = (feature, layer) => {
    if (feature.properties && feature.properties.name) {
      layer.bindPopup(
        `<strong>${feature.properties.name}</strong><br/>`
      );
        // Klick: Standort in filter.standorte ein oder ausschalten
        layer.on("click", () => {
          const k = kurzname(feature.properties.name);
          setFilter((prev) => ({
            ...prev,
            standorte: prev.standorte.includes(k)
              ? prev.standorte.filter((s) => s !== k)
              : [...prev.standorte, k],
          }));
        });
      }
    };

    // Aktiv = grün, nicht gewählt = grau (keine Auswahl = alle grün)
    const style = (feature) => {
      const aktiv =
        filter.standorte.length === 0 ||
        filter.standorte.includes(kurzname(feature.properties.name));
      return {
        color: aktiv ? "#00ff00" : "#888888",
        weight: 3,
        fillColor: aktiv ? "#00ff00" : "#bbbbbb",
        fillOpacity: aktiv ? 0.7 : 0.3,
      };
    };
    

  return (
    <MapContainer
      center={[47.3725, 8.5388]}
      zoom={14.5}
      style={{ height: "58svh", width: "100%" }}
    >
      <TileLayer
        url="https://wmts.geo.admin.ch/1.0.0/ch.swisstopo.pixelkarte-grau/default/current/3857/{z}/{x}/{y}.jpeg"
        attribution='&copy; <a href="https://www.swisstopo.admin.ch/">swisstopo</a>'
        minZoom={2}
        maxZoom={18}
        bounds={[[45.398181, 5.140242], [48.230651, 11.47757]]}
      />
      
      <GeoJSON 
        key={filter.standorte.join(",")}
        data={gebiete} 
        onEachFeature={onEachFeature}
        style={style}
        />
    </MapContainer>
  );
};