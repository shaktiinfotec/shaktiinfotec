import React, { useEffect, useState, useCallback } from 'react';
import {
  APIProvider,
  Map as GoogleMap,
  useMapsLibrary,
  useApiIsLoaded,
  useApiLoadingStatus,
  APILoadingStatus,
  type MapCameraChangedEvent,
  type MapCameraProps,
} from '@vis.gl/react-google-maps';
import { MapPin, ExternalLink } from 'lucide-react';

const HQ_ADDRESS =
  '403, Shri Sai Complex, Sanstha Vasahat, Raopura, Vadodara - 390001, Gujarat, India';

const PLACE_SEARCH_QUERIES = [
  'Shri Sai Complex, Sanstha Vasahat, Raopura, Vadodara, Gujarat 390001, India',
  'Sanstha Vasahat, Raopura, Vadodara, Gujarat 390001, India',
  'Raopura, Vadodara, Gujarat, India',
];

const DIRECTIONS_URL = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
  HQ_ADDRESS
)}`;

const VadodaraMapCanvas: React.FC = () => {
  const isLoaded = useApiIsLoaded();
  const loadingStatus = useApiLoadingStatus();
  const placesLib = useMapsLibrary('places');

  const [camera, setCamera] = useState<MapCameraProps | null>(null);
  const [lookupError, setLookupError] = useState<string | null>(null);
  const [isLookingUp, setIsLookingUp] = useState(true);

  useEffect(() => {
    if (
      loadingStatus === APILoadingStatus.FAILED ||
      loadingStatus === APILoadingStatus.AUTH_FAILURE
    ) {
      setLookupError('Unable to load Google Maps right now.');
      setIsLookingUp(false);
    }
  }, [loadingStatus]);

  useEffect(() => {
    if (!placesLib || !isLoaded) return;

    let cancelled = false;

    const resolveOfficeCoordinates = async () => {
      setIsLookingUp(true);
      setLookupError(null);

      try {
        for (const textQuery of PLACE_SEARCH_QUERIES) {
          const response = await placesLib.Place.searchByText({
            textQuery,
            fields: ['displayName', 'formattedAddress', 'location'],
            language: 'en',
            region: 'in',
            maxResultCount: 1,
          });

          const match = response.places?.[0];
          if (match?.location) {
            if (cancelled) return;
            const lat = match.location.lat();
            const lng = match.location.lng();
            const coords = { lat, lng };
            setCamera({
              center: coords,
              zoom: 16,
            });
            setIsLookingUp(false);
            return;
          }
        }

        if (!cancelled) {
          setLookupError('Location coordinates for Vadodara office could not be resolved.');
          setIsLookingUp(false);
        }
      } catch (err) {
        if (cancelled) return;
        const message = err instanceof Error ? err.message : String(err);
        if (
          message.includes('OVER_QUERY_LIMIT') ||
          message.includes('RESOURCE_EXHAUSTED') ||
          message.includes('Quota') ||
          message.includes('429')
        ) {
          window.dispatchEvent(new CustomEvent('gmp-quota-exceeded'));
        }
        setLookupError('Unable to load the interactive Vadodara map.');
        setIsLookingUp(false);
      }
    };

    void resolveOfficeCoordinates();

    return () => {
      cancelled = true;
    };
  }, [placesLib, isLoaded]);

  const handleCameraChanged = useCallback((ev: MapCameraChangedEvent) => {
    setCamera(ev.detail);
  }, []);

  if (lookupError) {
    return (
      <div className="w-full h-[420px] sm:h-[460px] flex flex-col items-center justify-center bg-slate-100 px-6 text-center">
        <MapPin className="w-8 h-8 text-[#057078] mb-3" aria-hidden="true" />
        <p className="font-display text-base font-bold text-slate-900">
          Shakti Infotech — Vadodara Head Quarters
        </p>
        <p className="mt-1 text-sm text-slate-600 max-w-md">{HQ_ADDRESS}</p>
        <p className="mt-2 text-xs text-slate-500">{lookupError}</p>
        <a
          href={DIRECTIONS_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-4 inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#057078] hover:bg-[#034c57] text-white text-sm font-medium transition-colors"
        >
          <span>View on Google Maps</span>
          <ExternalLink className="w-4 h-4" />
        </a>
      </div>
    );
  }

  if (isLookingUp || !camera) {
    return (
      <div className="w-full h-[420px] sm:h-[460px] flex flex-col items-center justify-center bg-slate-100 px-6 text-center">
        <div className="w-8 h-8 rounded-full border-2 border-[#057078] border-t-transparent animate-spin mb-3" />
        <p className="text-sm font-medium text-slate-600">
          Loading Vadodara Head Quarters map...
        </p>
      </div>
    );
  }

  return (
    <div className="w-full h-[440px] sm:h-[480px] relative">
      <a
        href={DIRECTIONS_URL}
        target="_blank"
        rel="noopener noreferrer"
        className="absolute top-3 left-3 z-10 inline-flex items-center gap-2 bg-white hover:bg-slate-50 text-[#1a73e8] border border-slate-200/80 shadow-[0_2px_6px_rgba(0,0,0,0.22)] rounded-sm px-3.5 py-2 text-sm font-medium transition-colors"
      >
        <span>Open in Maps</span>
        <ExternalLink className="w-4 h-4" aria-hidden="true" />
      </a>

      <GoogleMap
        center={camera.center}
        zoom={camera.zoom}
        onCameraChanged={handleCameraChanged}
        gestureHandling="cooperative"
        mapTypeControl={false}
        streetViewControl={false}
        fullscreenControl={true}
        zoomControl={false}
        internalUsageAttributionIds={['gmp_mcp_codeassist_v1_aistudio']}
        style={{ width: '100%', height: '100%' }}
      />
    </div>
  );
};

export const VadodaraOfficeMap: React.FC = () => {
  const apiKey = import.meta.env.VITE_GOOGLE_MAPS_API_KEY as string | undefined;

  return (
    <div className="mt-14 bg-white border border-[#dae4eb] rounded-2xl overflow-hidden shadow-sm">
      {apiKey ? (
        <APIProvider
          apiKey={apiKey}
          libraries={['places']}
          language="en"
          region="in"
        >
          <VadodaraMapCanvas />
        </APIProvider>
      ) : (
        <div className="w-full h-[420px] flex flex-col items-center justify-center bg-slate-100 px-6 text-center">
          <MapPin className="w-8 h-8 text-[#057078] mb-3" aria-hidden="true" />
          <p className="font-display text-base font-bold text-slate-900">
            Shakti Infotech — Vadodara Head Quarters
          </p>
          <p className="mt-1 text-sm text-slate-600 max-w-md">{HQ_ADDRESS}</p>
          <a
            href={DIRECTIONS_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#057078] hover:bg-[#034c57] text-white text-sm font-medium transition-colors"
          >
            <span>Open in Maps</span>
            <ExternalLink className="w-4 h-4" />
          </a>
        </div>
      )}
    </div>
  );
};
