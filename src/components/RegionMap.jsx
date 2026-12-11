import { useId, useState } from "react";
import korea from "../data/korea-map";
import { MAP_REGIONS, mapRegion } from "../lib/visuals";
import { REGIONS, regionForShape } from "../data/geography";

export function RegionMap({ value, onChange, compact = false, counts, detailed = false }) {
  const [hovered, setHovered] = useState(null);
  const titleId = useId();
  const choices = detailed ? REGIONS.map((region) => region.name) : MAP_REGIONS;
  const placeRegion = (id) => detailed ? regionForShape(id)?.name : mapRegion(id);
  return <div className={`map-explorer ${compact ? "map-compact" : ""} ${detailed ? "map-detailed" : ""}`}>
    <div className="map-drawing">
      <svg viewBox={korea.viewBox} role="group" aria-labelledby={titleId}>
        <title id={titleId}>대한민국 지역 선택 지도</title>
        {choices.map((region) => <g key={region} role="button" tabIndex={0}
          aria-label={`지도에서 ${region} 선택`} aria-pressed={value === region}
          className={`map-region ${value === region ? "is-selected" : ""} ${hovered === region ? "is-hovered" : ""}`}
          onClick={() => onChange(region)} onMouseEnter={() => setHovered(region)} onMouseLeave={() => setHovered(null)}
          onFocus={() => setHovered(region)} onBlur={() => setHovered(null)}
          onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); onChange(region); } }}>
          {korea.locations.filter((place) => placeRegion(place.id) === region).map((place) => <path key={place.id} data-place={place.id} data-selected={regionForShape(place.id)?.name === value} d={place.path} />)}
        </g>)}
        {!compact && <g className="map-place-labels" aria-hidden="true">
          <text x="152" y="121">서울</text><text x="345" y="407">부산</text>
          <text x="300" y="341">대구</text><text x="192" y="279">대전</text>
          <text x="140" y="413">광주</text><text x="112" y="614">제주</text>
        </g>}
      </svg>
    </div>
    <div className="map-controls">
      <h3>{detailed ? (hovered || value) : "지역 선택"}</h3>
      <div className="map-options" aria-label="지도 지역 선택">
        {(detailed ? [] : compact ? ["전체", ...MAP_REGIONS] : MAP_REGIONS).map((region) => <button key={region}
          aria-pressed={value === region} onClick={() => onChange(region)}
          onMouseEnter={() => setHovered(region)} onMouseLeave={() => setHovered(null)}
          onFocus={() => setHovered(region)} onBlur={() => setHovered(null)}>
          <span className="selection-mark" aria-hidden="true" /><span>{region === "전체" ? "전국" : region}</span>
          {counts && <small>{counts[region]}건</small>}
        </button>)}
      </div>
      <p className="map-caption">규제지역 지도는 아닙니다.</p>
      <a className="map-credit" href="https://github.com/VictorCazanave/svg-maps/tree/master/packages/south-korea" target="_blank" rel="noopener noreferrer">MapSVG · CC BY 4.0</a>
    </div>
  </div>;
}
