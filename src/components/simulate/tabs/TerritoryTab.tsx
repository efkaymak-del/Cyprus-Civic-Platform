import React, { useEffect, useState } from 'react';
import { useSimulation } from '../../../context/SimulationContext';
import { useLanguage } from '../../../context/LanguageContext';
import { MapContainer, TileLayer, GeoJSON, useMap } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';

// Component to handle map center/zoom updates
function ChangeView({ center, zoom }: { center: [number, number], zoom: number }) {
  const map = useMap();
  map.setView(center, zoom);
  return null;
}

export const TerritoryTab: React.FC = () => {
  const { state, dispatch } = useSimulation();
  const { t } = useLanguage();

  const handleSliderChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    dispatch({ type: 'SET_TERRITORY_NORTH_PCT', payload: parseFloat(e.target.value) });
  };

  return (
    <div className="flex flex-col h-full">
      <div className="mb-8">
        <h3 className="text-xl font-medium text-stone-900 mb-2">Territorial Adjustment</h3>
        <p className="text-stone-500 text-sm leading-relaxed max-w-2xl">
          Adjust the percentage of territory administered by the constituent states. The current status quo is approximately 36.2% for the Turkish Cypriot community.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 flex-grow">
        <div className="space-y-8">
          <div>
            <div className="flex justify-between items-end mb-4">
              <label className="text-sm font-medium text-stone-700">North Administration Area</label>
              <span className="text-2xl font-sans font-medium text-amber-600">{state.territory.northPercentage}%</span>
            </div>
            <input 
              type="range"
              min="25"
              max="37"
              step="0.1"
              value={state.territory.northPercentage}
              onChange={handleSliderChange}
              className="w-full h-2 bg-stone-200 rounded-lg appearance-none cursor-pointer accent-amber-600"
            />
            <div className="flex justify-between text-[10px] text-stone-400 mt-2 uppercase tracking-tighter">
              <span>Low (25%)</span>
              <span>Annan Plan (28.5%)</span>
              <span>Status Quo (36.2%)</span>
            </div>
          </div>

          <div className="bg-amber-50 p-4 border-l-4 border-amber-400">
            <h4 className="text-sm font-semibold text-amber-900 mb-1">Impact Analysis</h4>
            <div className="space-y-2 text-sm text-amber-800/80">
              <p>• Estimated returnees: {Math.round((36.2 - state.territory.northPercentage) * 5000)} people</p>
              <p>• Displacement of current residents: Minimal at this level</p>
            </div>
          </div>
        </div>

        <div className="h-[400px] border border-stone-200 bg-stone-100 relative grayscale opacity-75">
           {/* Mock Map UI to represent Leaflet since we don't have GeoJSON files readily available */}
           <div className="absolute inset-0 flex items-center justify-center text-stone-400 text-xs italic p-12 text-center">
              (Interactive Map of Cyprus would render here with the proposed boundary lines adjusting dynamically)
           </div>
           
           {/* 
             In a real app, I would use the following block with valid GeoJSON:
             <MapContainer center={[35.1264, 33.4299]} zoom={8} className="h-full w-full">
               <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
             </MapContainer>
           */}
        </div>
      </div>
    </div>
  );
};
