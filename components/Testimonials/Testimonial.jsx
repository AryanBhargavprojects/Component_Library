import React from "react"
import testimonialImg from "../../ Asset/IMG_0173.jpg"
import { FaQuoteLeft } from "react-icons/fa"

import classnames from "classnames"

export default function Testimonial({ className }) {
    const classes = classnames("testimonial", className === "Mobile" ? "testimonial-mobile" : className)
    
    return (
        <div className={classes}>
            <div className="testimonial-image-container">
                <img src={testimonialImg} alt="Aryan Bhargav" className="testimonial-image" />
            </div>
            <div className="testimonial-content">
                <FaQuoteLeft className="quote-icon" />
                <p className="quote-text">
                    Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed urna nulla vitae laoreet augue. Amet feugiat est integer dolor auctor adipiscing nunc urna, sit.
                </p>
                <div className="testimonial-author">
                    <p className="name">Aryan Bhargav</p>
                    <p className="role">Upcoming CTO</p>
                </div>
            </div>
        </div>
    )
}