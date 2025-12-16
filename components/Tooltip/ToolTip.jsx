
import React from "react"
import inboxIcon from "../../ Asset/Icons/Inbox.png"
import crossIcon from "../../ Asset/Icons/Cross.png"

import classnames from "classnames"

export default function ToolTip({ color = "black" }) {
    const tooltipClass = classnames("tooltip", `tooltip-${color}`)
    
    return (
        <div className={tooltipClass}>
            <div className="tooltip-header">
                <div className="tooltip-title-container">
                    <img src={inboxIcon} alt="Inbox" className="tooltip-icon" />
                    <h4 className="tooltip-title">Archive notes</h4>
                </div>
                <img src={crossIcon} alt="Close" className="tooltip-close" />
            </div>
            <p className="tooltip-text">
                Lorem ipsum dolor sit amet consectetur adipisicing elit oluptatum tenetur.
            </p>
        </div>
    )
}