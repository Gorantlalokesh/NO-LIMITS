import React from 'react';

interface LocationSelectorProps {
  onLocationChange?: (location: string) => void;
}

// Vijayawada areas within ~10km radius
const nearbyLocations = [
  'Vijayawada (City Center)',
  'Benz Circle',
  'Labbipet',
  'Moghalrajpuram',
  'Patamata',
  'Governorpet',
  'Auto Nagar',
  'Kanuru',
  'Gunadala',
  'Krishna Lanka',
  'Ajit Singh Nagar',
  'Gollapudi',
  'Poranki',
  'Payakapuram',
  'Machavaram',
  'Satyanarayanapuram',
  'Suryaraopet',
  'Chuttugunta',
  'Kothapet',
  'Penamaluru',
  'One Town',
  'Two Town',
  'Gandhinagar',
  'Ramavarappadu',
  'Prasadampadu',
  'Singh Nagar',
  'Nidamanuru',
  'Enikepadu',
  'Tadigadapa',
  'Nunna',
  'Vuyyuru Road',
  'Vidyadharapuram',
  'Siddhartha Nagar',
  'Veterinary Colony',
  'Ashok Nagar',
];

export default function LocationSelector({ onLocationChange }: LocationSelectorProps) {
  const [location, setLocation] = React.useState('Vijayawada (City Center)');
  const [isOpen, setIsOpen] = React.useState(false);
  const [loading, setLoading] = React.useState(false);
  const [search, setSearch] = React.useState('');
  const dropdownRef = React.useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    const handleClick = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClick);
    return () => document.removeEventListener('mousedown', handleClick);
  }, []);

  const filteredLocations = search.trim()
    ? nearbyLocations.filter((loc) => loc.toLowerCase().includes(search.toLowerCase()))
    : nearbyLocations;

  const handleGeolocation = () => {
    setLoading(true);
    if ('geolocation' in navigator) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          const { latitude, longitude } = position.coords;
          const locStr = `Near ${latitude.toFixed(3)}°N, ${longitude.toFixed(3)}°E`;
          setLocation(locStr);
          onLocationChange?.(locStr);
          setIsOpen(false);
          setLoading(false);
        },
        () => { setLoading(false); alert('Location access denied. Please select manually.'); }
      );
    } else { setLoading(false); alert('Geolocation not supported'); }
  };

  const selectCity = (city: string) => {
    setLocation(city);
    onLocationChange?.(city);
    setIsOpen(false);
    setSearch('');
  };

  return (
    <div className="relative" ref={dropdownRef}>
      <button onClick={() => setIsOpen(!isOpen)}
        className="flex items-center text-sm text-gray-600 hover:text-gray-800 transition max-w-[200px]">
        <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-1 text-green-600 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
        </svg>
        <span className="truncate font-medium">{location}</span>
        <svg xmlns="http://www.w3.org/2000/svg" className="h-3 w-3 ml-1 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
        </svg>
      </button>

      {isOpen && (
        <div className="absolute z-30 top-full left-0 mt-2 bg-white rounded-xl shadow-xl w-72 border border-gray-100 overflow-hidden">
          <button onClick={handleGeolocation} disabled={loading}
            className="w-full px-4 py-3 text-sm bg-green-50 text-green-700 hover:bg-green-100 disabled:opacity-50 flex items-center space-x-2 border-b border-gray-100 font-medium">
            <span>📍</span>
            <span>{loading ? 'Detecting...' : 'Use My Current Location'}</span>
          </button>
          <div className="p-2 border-b border-gray-100">
            <input type="text" placeholder="Search area in Vijayawada..." value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-green-500" autoFocus />
          </div>
          <div className="p-1">
            <p className="text-[10px] text-gray-400 font-bold uppercase tracking-wider px-3 py-1.5">
              Vijayawada · within 10 km
            </p>
            <ul className="max-h-52 overflow-y-auto">
              {filteredLocations.map((city) => (
                <li key={city}>
                  <button onClick={() => selectCity(city)}
                    className={`w-full text-left px-3 py-2 text-sm rounded-lg transition ${location === city ? 'bg-green-50 text-green-700 font-medium' : 'text-gray-700 hover:bg-gray-50'}`}>
                    {city}
                  </button>
                </li>
              ))}
              {filteredLocations.length === 0 && (
                <li className="px-3 py-3 text-sm text-gray-400 text-center">No areas found</li>
              )}
            </ul>
          </div>
        </div>
      )}
    </div>
  );
}
