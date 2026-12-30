import { useState } from "react";
import regions from "@/data/italy-regions.json";

export function ItalyMap() {
  const [selectedId, setSelectedId] = useState(12);
  const [failedImage, setFailedImage] = useState<string | null>(null);
  const selected = regions.find((region) => region.id === selectedId);
  if (!selected) throw new Error(`Unknown Italian region: ${selectedId}`);

  function selectRegion(id: number) {
    setFailedImage(null);
    setSelectedId(id);
  }

  return (
    <section className="italy-guide" aria-labelledby="italy-guide-title">
      <div className="italy-guide-heading">
        <p className="eyebrow">A TASTE OF ITALY</p>
        <h2 id="italy-guide-title">Discover Italy, <em>one region at a time.</em></h2>
        <p>
          Explore regional specialties beyond our portfolio. Select a region on the map
          <span className="italy-mobile-select"> or from the list</span>.
        </p>
      </div>
      <div className="italy-guide-layout">
        <div className="italy-map-panel">
          <div className="italy-mobile-select">
            <label htmlFor="italy-region">Explore a region</label>
            <div className="portfolio-select">
              <select
                id="italy-region"
                value={selectedId}
                onChange={(event) => selectRegion(Number(event.currentTarget.value))}
              >
                {[...regions].sort((a, b) => a.name.localeCompare(b.name)).map((region) => (
                  <option key={region.id} value={region.id}>{region.name}</option>
                ))}
              </select>
              <span className="italy-select-arrow" aria-hidden="true">⌄</span>
            </div>
          </div>
          <svg
            className="italy-map"
            viewBox="0 0 500 650"
            role="group"
            aria-label="Map of Italian regions"
          >
            {regions.map((region) => (
              <path
                key={region.id}
                d={region.path}
                className="italy-region"
                data-selected={region.id === selectedId}
                fillRule="evenodd"
                role="button"
                tabIndex={0}
                aria-label={region.name}
                aria-pressed={region.id === selectedId}
                onClick={() => selectRegion(region.id)}
                onKeyDown={(event) => {
                  if (event.key === "Enter" || event.key === " ") {
                    event.preventDefault();
                    selectRegion(region.id);
                  }
                }}
              >
                <title>{region.name}</title>
              </path>
            ))}
          </svg>
          <p className="italy-map-credit">
            Map adapted from <a href="https://github.com/openpolis/geojson-italy">Openpolis / ISTAT</a>,{" "}
            <a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a>.
          </p>
        </div>
        <div className="italy-region-details" aria-live="polite">
          <div className="italy-region-header">
            <p className="eyebrow">REGIONAL SPECIALTY</p>
            <h3>{selected.name}</h3>
          </div>
          <div className="italy-dish-photo">
            {failedImage === selected.image ? (
              <p>Photo temporarily unavailable.</p>
            ) : (
              <img
                key={selected.image}
                src={selected.image}
                alt={selected.dish}
                onError={() => setFailedImage(selected.image)}
              />
            )}
          </div>
          <div className="italy-region-content">
            <h4>{selected.dish}</h4>
            <p className="italy-photo-credit">
              Photo: <a href={selected.source}>{selected.credit}</a> /{" "}
              <a href={`https://creativecommons.org/licenses/${selected.license.toLowerCase().replace("cc ", "").replace(" ", "/")}/`}>
                {selected.license}
              </a>
            </p>
            <div className="italy-more">
              <p className="italy-more-label">MORE TO DISCOVER</p>
              <ul>
                {selected.otherDishes.map((dish) => <li key={dish}>{dish}</li>)}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
