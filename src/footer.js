import React from "react";
import "./LinksBar.css";

// First row
const linksRow1 = [
  "Countries", "Regions", "Cities", "Districts", "Airports", "Hotels",
  "Places of interest", "Vacation Homes", "Apartments", "Resorts",
  "Villas", "Hostels", "B&Bs", "Guest Houses", "Unique places to stay",
  "All destinations"
];

// Second row
const linksRow2 = [
  "All flight destinations", "All car rental locations",
  "All vacation destinations", "Guides", "Discover",
  "Reviews", "Discover monthly stays"
];

const Row = ({ items }) => (
  <div className="linksRow">
    {items.map((item, index) => (
      <React.Fragment key={index}>
        <a href="#" className="linkItem">{item}</a>
        {index !== items.length - 1 && <span className="separator">·</span>}
      </React.Fragment>
    ))}
  </div>
);

export default function LinksBar() {
  return (
    <div className="linksWrapper">
      <Row items={linksRow1} />
      <Row items={linksRow2} />
    </div>
  );
}
