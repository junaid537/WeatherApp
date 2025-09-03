import React, { useEffect } from "react";

// Extend the global window object to include `initMap`
declare global {
  interface Window {
    google: any;
    initMap: () => void;
  }
}

interface Coordinates {
  lat: number;
  lng: number;
}

interface Props {
  coordinates: Coordinates;
}

const GoogleMapComponent = ({ coordinates }: Props) => {
  useEffect(() => {
    // Clear the existing initMap function (if any)
    window.initMap = () => {
      // Ensure the google maps API is loaded
      if (!window.google || !window.google.maps) {
        console.error("Google Maps API is not loaded.");
        return;
      }

      // Initialize map
      const map = new window.google.maps.Map(
        document.getElementById("map") as HTMLElement,
        {
          zoom: 18,
          center: coordinates,
        }
      );

      const redMarkerIcon = {
        url: "http://maps.google.com/mapfiles/ms/icons/red-dot.png",
        scaledSize: new window.google.maps.Size(40, 40),
      };

      new window.google.maps.Marker({
        position: coordinates,
        map: map,
        icon: redMarkerIcon,
        title: "Your Location",
      });

      const bounds: { [key in 17 | 18 | 19 | 20]: number[][] } = {
        17: [
          [20969, 20970],
          [50657, 50658],
        ],
        18: [
          [41939, 41940],
          [101315, 101317],
        ],
        19: [
          [83878, 83881],
          [202631, 202634],
        ],
        20: [
          [167757, 167763],
          [405263, 405269],
        ],
      };

      const imageMapType = new window.google.maps.ImageMapType({
        getTileUrl: function (coord: any, zoom: number) {
          if (
            zoom < 17 ||
            zoom > 20 ||
            bounds[zoom as 17 | 18 | 19 | 20][0][0] > coord.x ||
            coord.x > bounds[zoom as 17 | 18 | 19 | 20][0][1] ||
            bounds[zoom as 17 | 18 | 19 | 20][1][0] > coord.y ||
            coord.y > bounds[zoom as 17 | 18 | 19 | 20][1][1]
          ) {
            return "";
          }
          return `https://www.gstatic.com/io2010maps/tiles/5/L2_${zoom}_${coord.x}_${coord.y}.png`;
        },
        tileSize: new window.google.maps.Size(256, 256),
      });

      map.overlayMapTypes.push(imageMapType);
    };

    const loadGoogleMapsScript = () => {
      // If the Google Maps script is already loaded, just call initMap
      if (window.google && window.google.maps) {
        window.initMap();
        return;
      }

      // Remove any existing script tag to avoid duplicate script loading
      const existingScript = document.querySelector(
        'script[src^="https://maps.googleapis.com/maps/api/js"]'
      );
      if (existingScript) {
        existingScript.remove();
      }

      // Create and append the Google Maps API script
      const script = document.createElement("script");
      script.src =
        "https://maps.googleapis.com/maps/api/js?key=AIzaSyD-FYoQaP6txh9JpXSGu83c2lsdGshXKjE&callback=initMap"; // Replace with your actual API key
      script.async = true;
      script.defer = true;
      script.onload = () => {
        if (window.google && window.google.maps) {
          window.initMap(); // Call initMap once the script loads
        }
      };
      document.body.appendChild(script);
    };

    loadGoogleMapsScript();

    // Cleanup when the component unmounts
    return () => {
      const script = document.querySelector(
        'script[src^="https://maps.googleapis.com/maps/api/js"]'
      );
      if (script) {
        script.remove();
      }
      window.initMap = () => {}; // Clear initMap function
    };
  }, [coordinates]);

  return (
    <div>
      <div id="map" style={{ width: "100%", height: "500px" }}></div>
    </div>
  );
};

export default GoogleMapComponent;



