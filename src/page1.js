import React from "react";
import "./page1.css";
import { FaBed, FaCar } from "react-icons/fa";   
import { Globe } from "lucide-react";
 import {  FaUser } from "react-icons/fa";
import { FaCalendarAlt } from "react-icons/fa";
const destinations = [
  {
    name: "Trondheim",
    country: "Norway",
    flag: "/img/1.png",
    image:
      "/img/1.1.webp",
  },
  {
    name: "Sixt",
    country: "France",
    flag: "/img/2.png",
    image:
      "/img/2.1.webp",
  },
  {
    name: "Bransgore",
    country: "United Kingdom",
    flag: "/img/3.png",
    image:
     "/img/3.1.webp",
  },
  {
    name: "Cala Anguila",
    country: "Spain",
    flag: "/img/4.png",
    image:
      "/img/4.1.webp",
  },
  {
    name: "Pieve Di Ledro",
    country: "Italy",
    flag: "/img/5.png",
    image:
     "/img/5.1.webp",
  },
];
const properties = [
{
id: 1,
title: "Hotels",
image:
"img/11.jpeg",
},
{
id: 2,
title: "Apartments",
image:
"img/12.jpeg",
},
{
id: 3,
title: "Resorts",
image:
"img/13.jpeg",
},
{
id: 4,
title: "Villas",
image:
"img/14.jpeg",
},
];
function Navbar() {
  return (
    <>
      <nav className="navbar">
        {/* Left Section */}
        <div className="navbar-left">
          <h2 className="logo">Booking.com</h2>

          {/* Tabs BELOW logo */}
          <div className="tabs">
            <button className="tab active">
              <FaBed /> Stays
            </button>
            <button className="tab">
              <FaCar /> Car rental
            </button>
          </div>
        </div>

        {/* Right Section */}
        <div className="navbar-right">
          <span className="currency">INR</span>

          {/* India flag inside a circle */}
          <div className="flag-circle">
            <img src="/img/india.png" alt="India Flag" className="flag" />
          </div>

          <div className="help-circle">?</div>

          <a href="/" className="link">List your property</a>
          <button className="btn">Register</button>
          <button className="btn">Sign in</button>
        </div>
      </nav>

      {/* Partnership Section */}
      <section className="partnership">
        <p className="partner-text">In partnership with</p>
        <img src="/img/logo.png" alt="MSN Logo" className="partner-logo" />
      </section>
      
 
    <section className="hero">
      <div className="hero-content">
        <h1 className="hero-title">Find your next stay</h1>
        <p className="hero-subtitle">
          Search deals on hotels, homes, and much more...
        </p>

        {/* Search Bar */}
       <div className="search-bar">
  <div className="search-item">
    <FaBed className="icon" />
    <span>Where are you going?</span>
  </div>

  <div className="search-item">
    <FaCalendarAlt className="icon" />
    <span>Check-in — Check-out</span>
  </div>

  <div className="search-item">
    <FaUser className="icon" />
    <span>2 adults · 0 children · 1 room</span>
  </div>

  <button className="search-btn">Search</button>
</div>
 
      </div>
    </section>
    <div className="work-check"> <input type="checkbox" id="work" /> <label htmlFor="work">I'm traveling for work</label> </div>
   

   <section className="offers">
      <h2 className="offers-title">Offers</h2>
      <p className="offers-subtitle">
        Promotions, deals, and special offers for you
      </p>

      <div className="offers-grid">
        {/* Card 1 */}
        <div className="offer-card">
          <div className="offer-content">
            <h3>Quick escape, quality time</h3>
            <p>Save up to 20% with a Getaway Deal</p>
            <button className="offer-btn">Save on stays</button>
          </div>
          <img
            src="/img/1.jpeg"
            alt="deal1"
            className="offer-image"
          />
        </div>

        {/* Card 2 (dark background) */}
        <div className="offer-card dark">
          <div className="offer-content">
            <span className="small-text">Late Escape Deals</span>
            <h3>Go for a good time, not a long time</h3>
            <p className="p2">Squeeze out the last bit of sun with at least 15% off</p>
            <button className="offer-btn blue">Find deals</button>
          </div>
          <img
            src="/img/2.jpeg"
            alt="deal2"
            className="offer-bg"
          />
        </div>

        {/* Card 3 */}
        <div className="offer-card small">
          <img
            src="/img/3.jpg"
            alt="deal3"
            className="offer-thumb"
          />
          <div className="offer-content">
            <h4>Save 15% with Late Escape Deals</h4>
            <p>Explore thousands of destinations worldwide and save 15% or more</p>
            <button className="offer-btn outline">Find Late Escape Deals</button>
          </div>
          <span className="close">×</span>
        </div>

        {/* Card 4 */}
        <div className="offer-card small">
          <img
            src="/img/1.jpeg"
            alt="deal4"
            className="offer-thumb"
          />
          <div className="offer-content">
            <h4>Getaway Deals</h4>
            <p>Quick escape, quality time</p>
            <button className="offer-btn outline">Save on stays</button>
          </div>
          <span className="close">×</span>
        </div>
      </div>
    </section>



<div className="fishes-container">
<h2 className="fishes-title">Browse by property type</h2>
<div className="fishes-grid">
{properties.map((item) => (
<div key={item.id} className="fishes-card">
<img
src={item.image}
alt={item.title}
className="fishes-image"
/>
<h3 className="fishes-name">{item.title}</h3>
</div>
))}
</div>
</div>  



<div className="kitkat">
  {destinations.map((place, idx) => (
    <div className="snickers" key={idx}>
      <img src={place.image} alt={place.name} className="mars" />
      <div className="bounty">
        {place.name}
        <img src={place.flag} alt="flag" className="twix" /> {/* ✅ fixed */}
      </div>
    </div>
  ))}
</div>


    
    </>
    
  );
}

export default Navbar;    