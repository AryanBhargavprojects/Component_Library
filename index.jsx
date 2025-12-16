
import React from "react";
import Badge from "./components/Badges/Badges"
import ReactDOM from "react-dom/client";
import Testimonial from "./components/Testimonials/Testimonial"
import ToolTip from "./components/Tooltip/ToolTip"
import Popup from "./components/Popup/Popup";

function App() {
  const colors = ["gray", "red", "yellow", "green", "blue", "indigo", "purple", "pink"]

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
      {/* Squares */}
      <div>
        <h3>Square Badges</h3>
        <div style={{ display: 'flex', flexWrap: 'wrap' }}>
          {colors.map(color => (
            <Badge key={`square-${color}`} color={color} shape="square">
              Badge
            </Badge>
          ))}
        </div>
      </div>

      {/* Pills */}
      <div>
        <h3>Pill Badges</h3>
        <div style={{ display: 'flex', flexWrap: 'wrap' }}>
          {colors.map(color => (
            <Badge key={`pill-${color}`} color={color} shape="pill">
              Badge
            </Badge>
          ))}
        </div>
      </div>
      <div>
      <h3>Testimonials </h3>
      <Testimonial />
      </div>
      <div>
      <h3>Mobile Testimonials </h3>
      <Testimonial className = {"Mobile"} />
      </div>
      <div>
      <h3>Tooltip </h3>
      <div style={{ display: 'flex', gap: '40px', alignItems: 'flex-start' }}>
        {/* Dark Column */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '40px' }}>
            {["black", "blue", "purple", "green"].map(color => (
                <ToolTip key={color} color={color} />
            ))}
        </div>
        
        {/* Light Column */}
         <div style={{ display: 'flex', flexDirection: 'column', gap: '40px' }}>
            {["light-white", "light-blue", "light-purple", "light-green"].map(color => (
                <ToolTip key={color} color={color} />
            ))}
          </div>
      </div>
      </div>
      <div>
      <h3>Popup </h3>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '20px' }}>
          <Popup text="Success"/> 
          <Popup text="Warning" /> 
        </div>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '20px', marginTop: '20px', marginBottom: '20px' }}>
          <Popup text="Error"/> 
          <Popup text="Information"/>
      </div>
    </div>
      </div>
  )
}

ReactDOM.createRoot(document.getElementById('root')).render(<App />);
