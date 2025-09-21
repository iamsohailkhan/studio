'use client';

import { APIProvider, Map, Marker } from '@vis.gl/react-google-maps';

const GoogleMap = () => {
  const apiKey = process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY;
  // Coordinates for 953 Catamaran Ct, Alpharetta GA 30005
  const position = { lat: 34.0933, lng: -84.2800 }; 

  if (!apiKey || apiKey === "YOUR_API_KEY_HERE") {
    return (
      <div className="bg-muted rounded-lg flex items-center justify-center h-full min-h-[400px]">
        <div className="text-center text-muted-foreground p-4">
          <p className="font-semibold">Google Map could not be loaded.</p>
          <p className="text-sm">
            Please provide a Google Maps API key in your{' '}
            <code className="bg-gray-200 dark:bg-gray-700 text-black dark:text-white px-1 py-0.5 rounded-sm font-mono text-xs">
              .env.local
            </code>{' '}
            file as{' '}
            <code className="bg-gray-200 dark:bg-gray-700 text-black dark:text-white px-1 py-0.5 rounded-sm font-mono text-xs">
              NEXT_PUBLIC_GOOGLE_MAPS_API_KEY
            </code>.
          </p>
        </div>
      </div>
    );
  }

  return (
    <APIProvider apiKey={apiKey}>
      <Map
        defaultCenter={position}
        defaultZoom={15}
        gestureHandling={'greedy'}
        disableDefaultUI={true}
        mapId="softrapolate_map"
        className="rounded-xl h-full w-full"
      >
        <Marker position={position} />
      </Map>
    </APIProvider>
  );
};

export default GoogleMap;
