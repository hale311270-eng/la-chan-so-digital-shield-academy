import { useEffect, useRef, useState } from 'react';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { LocateFixed, MapPin } from 'lucide-react';

const LAT = 21.02895;
const LNG = 105.81387;
const DEFAULT_ZOOM = 16;

type TileSourceKey = 'esri' | 'osmde';

const TILE_SOURCES: Record<
  TileSourceKey,
  { label: string; url: string; attribution: string; maxZoom: number }
> = {
  esri: {
    label: 'Bản đồ đường phố',
    url: 'https://server.arcgisonline.com/ArcGIS/rest/services/World_Street_Map/MapServer/tile/{z}/{y}/{x}',
    attribution: 'Tiles &copy; Esri',
    maxZoom: 19,
  },
  osmde: {
    label: 'OpenStreetMap',
    url: 'https://tile.openstreetmap.de/{z}/{x}/{y}.png',
    attribution: '&copy; <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener noreferrer">OpenStreetMap</a> contributors',
    maxZoom: 19,
  },
};

function createPinIcon(): L.DivIcon {
  return L.divIcon({
    className: 'bg-transparent border-0',
    iconSize: [36, 44],
    iconAnchor: [18, 44],
    popupAnchor: [0, -40],
    html: `<svg xmlns="http://www.w3.org/2000/svg" width="36" height="44" viewBox="0 0 36 44" aria-hidden="true">
      <path d="M18 1C8.611 1 1 8.611 1 18c0 11.4 15.1 24.3 15.74 24.84a2 2 0 0 0 2.52 0C19.9 42.3 35 29.4 35 18 35 8.611 27.389 1 18 1Z" fill="#0B1F3A" stroke="#FFFFFF" stroke-width="2"/>
      <circle cx="18" cy="17.5" r="7" fill="#06B6D4"/>
      <circle cx="18" cy="17.5" r="3" fill="#0B1F3A"/>
    </svg>`,
  });
}

export function LocationMap() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const mapRef = useRef<L.Map | null>(null);
  const layerRef = useRef<L.TileLayer | null>(null);
  const [source, setSource] = useState<TileSourceKey>('esri');
  const [allFailed, setAllFailed] = useState(false);

  useEffect(() => {
    const el = containerRef.current;
    if (!el || mapRef.current) return;

    const map = L.map(el, {
      center: [LAT, LNG],
      zoom: DEFAULT_ZOOM,
      scrollWheelZoom: false,
      zoomControl: true,
    });

    const popupNode = document.createElement('div');
    const titleEl = document.createElement('strong');
    titleEl.textContent = 'Lá Chắn Số – Digital Shield Academy';
    titleEl.className = 'block text-xs font-semibold text-[#0B1F3A] mb-0.5';
    const addrEl = document.createElement('span');
    addrEl.textContent = '68 Nguyễn Chí Thanh, Đống Đa, Hà Nội, Việt Nam';
    addrEl.className = 'text-xs text-slate-600';
    popupNode.appendChild(titleEl);
    popupNode.appendChild(addrEl);

    L.marker([LAT, LNG], {
      icon: createPinIcon(),
      title: '68 Nguyễn Chí Thanh, Đống Đa, Hà Nội',
    })
      .addTo(map)
      .bindPopup(popupNode)
      .openPopup();

    mapRef.current = map;

    const handleResize = () => map.invalidateSize();
    const timer = window.setTimeout(handleResize, 200);
    window.addEventListener('resize', handleResize);

    return () => {
      window.clearTimeout(timer);
      window.removeEventListener('resize', handleResize);
      map.remove();
      mapRef.current = null;
      layerRef.current = null;
    };
  }, []);

  useEffect(() => {
    const map = mapRef.current;
    if (!map) return;

    if (layerRef.current) {
      map.removeLayer(layerRef.current);
      layerRef.current = null;
    }

    const cfg = TILE_SOURCES[source];
    let errorCount = 0;
    let loadedAny = false;

    const layer = L.tileLayer(cfg.url, {
      attribution: cfg.attribution,
      maxZoom: cfg.maxZoom,
      referrerPolicy: 'strict-origin-when-cross-origin',
    });

    layer.on('tileload', () => {
      loadedAny = true;
      setAllFailed(false);
    });

    layer.on('tileerror', () => {
      errorCount += 1;
      if (!loadedAny && errorCount >= 3) {
        if (source === 'esri') {
          setSource('osmde');
        } else {
          setAllFailed(true);
        }
      }
    });

    layer.addTo(map);
    layerRef.current = layer;

    return () => {
      layer.off();
    };
  }, [source]);

  const recenter = () => {
    mapRef.current?.setView([LAT, LNG], DEFAULT_ZOOM, { animate: true });
  };

  const retryLoad = () => {
    setAllFailed(false);
    if (layerRef.current && mapRef.current) {
      mapRef.current.removeLayer(layerRef.current);
      layerRef.current = null;
    }
    setSource((prev) => (prev === 'esri' ? 'osmde' : 'esri'));
    window.setTimeout(() => mapRef.current?.invalidateSize(), 100);
  };

  return (
    <div className="relative isolate h-80 sm:h-96 w-full bg-slate-100">
      <div
        ref={containerRef}
        role="region"
        aria-label="Bản đồ tương tác vị trí 68 Nguyễn Chí Thanh, Đống Đa, Hà Nội"
        className="h-full w-full z-0"
      />
      {allFailed && (
        <div className="absolute inset-0 z-[600] bg-slate-100 flex flex-col items-center justify-center text-center px-6">
          <div className="h-11 w-11 rounded-xl bg-[#0B1F3A] text-cyan-300 flex items-center justify-center">
            <MapPin className="h-5 w-5" aria-hidden="true" />
          </div>
          <p className="mt-3 text-sm font-semibold text-[#0B1F3A]">
            68 Nguyễn Chí Thanh, Đống Đa, Hà Nội, Việt Nam
          </p>
          <p className="mt-1 text-xs text-slate-600 tabular-nums">
            Tọa độ: {LAT.toFixed(5)}, {LNG.toFixed(5)}
          </p>
          <p className="mt-2 max-w-md text-xs text-slate-500">
            Mạng hiện tại không tải được ảnh nền bản đồ. Bạn có thể bấm nút bên trên để mở trực tiếp trên OpenStreetMap hoặc Google Maps.
          </p>
          <button
            type="button"
            onClick={retryLoad}
            className="mt-4 rounded-lg bg-[#0B1F3A] px-4 py-2 text-xs font-semibold text-white hover:bg-[#102B50] transition-colors"
          >
            Thử tải lại bản đồ
          </button>
        </div>
      )}
      <div className="absolute top-3 right-3 z-[500] flex items-center gap-1.5">
        <div className="inline-flex rounded-lg border border-slate-200 bg-white/95 p-0.5 shadow-sm backdrop-blur-sm">
          {(Object.keys(TILE_SOURCES) as TileSourceKey[]).map((key) => (
            <button
              key={key}
              type="button"
              onClick={() => setSource(key)}
              aria-pressed={source === key}
              className={`rounded-md px-2.5 py-1 text-xs font-medium transition-colors ${
                source === key
                  ? 'bg-[#0B1F3A] text-white'
                  : 'text-slate-700 hover:bg-slate-100'
              }`}
            >
              {TILE_SOURCES[key].label}
            </button>
          ))}
        </div>
        <button
          type="button"
          onClick={recenter}
          title="Quay về đúng vị trí"
          aria-label="Quay về đúng vị trí 68 Nguyễn Chí Thanh"
          className="h-8 w-8 inline-flex items-center justify-center rounded-lg border border-slate-200 bg-white/95 text-[#0B1F3A] shadow-sm hover:bg-slate-100 transition-colors"
        >
          <LocateFixed className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}
