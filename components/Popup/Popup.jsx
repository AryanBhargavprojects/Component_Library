import React from "react"
import { FaRegCheckCircle } from "react-icons/fa" // Success
import { FiAlertTriangle } from "react-icons/fi" // Warning (using feather icon for alert triangle similarity)
import { FiXCircle } from "react-icons/fi" // Error
import { FiInfo } from "react-icons/fi" // Info
import classnames from "classnames"

export default function Popup({ text = "Success" }) {
    // Map text prop to internal variant logic
    let variant = "success";
    let Icon = FaRegCheckCircle;
    let message = "Your work has been saved";

    if (text === "Warning") {
        variant = "warning";
        Icon = FiAlertTriangle;
        message = "A network error was detected";
    } else if (text === "Error") {
        variant = "error";
        Icon = FiXCircle;
        message = "Please re-save your work again";
    } else if (text === "Information") {
        variant = "info";
        Icon = FiInfo;
        message = "Please read updated information";
    }

    const popupClass = classnames("popup", `popup-${variant}`)

    return (
        <div className={popupClass}>
             <div className="popup-icon-container">
                <Icon className="popup-icon" />
             </div>
             <div className="popup-content">
                <h4 className="popup-title">{text}</h4>
                <p className="popup-message">{message}</p>
             </div>
        </div>
    )
}