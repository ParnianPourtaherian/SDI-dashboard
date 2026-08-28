/* ============================================================
   Shared project symbology — mirrors the "Cluster" map legend:
   Category -> color (fill), Sector -> shape
   ============================================================ */

const CATEGORY_COLORS = {
  "Economic Anchor": "#1B6E6B",
  "Strategic Infrastructure": "#8FC1E3",
  "Infrastructure Densification (IDP)": "#E8C547"
};
const CATEGORY_ORDER = ["Economic Anchor", "Strategic Infrastructure", "Infrastructure Densification (IDP)"];

const LINE_COLOR = "#5B9BD5"; // Strategic Infrastructure roads / rail
const STROKE = "#16233C";

const SECTOR_ORDER = ["Automotive","Fertilizer","ICT","Mining","Oil & Gas","Power","SEZ","Tourism","Transport"];

// Returns raw SVG markup for a shape, filled with `color`, sized to a 22x22 box
function sectorShapeSVG(sector, color) {
  const c = color || "#2C8791";
  switch (sector) {
    case "Automotive": // X
      return `<svg width="22" height="22" viewBox="0 0 22 22">
        <line x1="5" y1="5" x2="17" y2="17" stroke="${c}" stroke-width="4" stroke-linecap="round"/>
        <line x1="17" y1="5" x2="5" y2="17" stroke="${c}" stroke-width="4" stroke-linecap="round"/>
        <line x1="5" y1="5" x2="17" y2="17" stroke="${STROKE}" stroke-width="1"/>
        <line x1="17" y1="5" x2="5" y2="17" stroke="${STROKE}" stroke-width="1"/>
      </svg>`;
    case "Fertilizer": // hexagon
      return `<svg width="22" height="22" viewBox="0 0 22 22">
        <polygon points="11,2 19,7 19,15 11,20 3,15 3,7" fill="${c}" stroke="${STROKE}" stroke-width="1.5"/>
      </svg>`;
    case "ICT": // cross / plus
      return `<svg width="22" height="22" viewBox="0 0 22 22">
        <rect x="8.5" y="2" width="5" height="18" fill="${c}" stroke="${STROKE}" stroke-width="1"/>
        <rect x="2" y="8.5" width="18" height="5" fill="${c}" stroke="${STROKE}" stroke-width="1"/>
      </svg>`;
    case "Mining": // star
      return `<svg width="22" height="22" viewBox="0 0 22 22">
        <polygon points="11,1 13.7,8 21,8 15.2,12.6 17.3,20 11,15.8 4.7,20 6.8,12.6 1,8 8.3,8"
          fill="${c}" stroke="${STROKE}" stroke-width="1.2"/>
      </svg>`;
    case "Oil & Gas": // circle
      return `<svg width="22" height="22" viewBox="0 0 22 22">
        <circle cx="11" cy="11" r="8.5" fill="${c}" stroke="${STROKE}" stroke-width="1.5"/>
      </svg>`;
    case "Power": // thin diamond
      return `<svg width="22" height="22" viewBox="0 0 22 22">
        <rect x="6" y="6" width="10" height="10" fill="${c}" stroke="${STROKE}" stroke-width="1.5" transform="rotate(45 11 11)"/>
      </svg>`;
    case "SEZ": // large diamond
      return `<svg width="22" height="22" viewBox="0 0 22 22">
        <rect x="3.5" y="3.5" width="15" height="15" fill="${c}" stroke="${STROKE}" stroke-width="1.5" transform="rotate(45 11 11)"/>
      </svg>`;
    case "Tourism": // triangle
      return `<svg width="22" height="22" viewBox="0 0 22 22">
        <polygon points="11,2 20,19 2,19" fill="${c}" stroke="${STROKE}" stroke-width="1.5"/>
      </svg>`;
    case "Transport": // square
    default:
      return `<svg width="22" height="22" viewBox="0 0 22 22">
        <rect x="3" y="3" width="16" height="16" fill="${c}" stroke="${STROKE}" stroke-width="1.5"/>
      </svg>`;
  }
}

function makeProjectIcon(category, sector, isLineIntent) {
  const color = CATEGORY_COLORS[category] || "#2C8791";
  const shape = sectorShapeSVG(sector, color);
  const html = isLineIntent
    ? `<div style="position:relative;width:22px;height:22px;">
         <svg width="22" height="22" viewBox="0 0 22 22" style="position:absolute;top:0;left:0;">
           <circle cx="11" cy="11" r="10.2" fill="none" stroke="${STROKE}" stroke-width="1.3" stroke-dasharray="2.5,2"/>
         </svg>
         <div style="position:absolute;top:0;left:0;">${shape}</div>
       </div>`
    : shape;
  return L.divIcon({
    html,
    className: 'project-icon',
    iconSize: [22, 22],
    iconAnchor: [11, 11],
    tooltipAnchor: [0, -11]
  });
}

// Style function for line features (roads / rail)
function lineStyle() {
  return { color: LINE_COLOR, weight: 4, opacity: 0.9 };
}
