

import React from "react";
import classnames from "classnames";

export default function Badge({ children, color = 'gray', shape = 'square' }) {
    const className = classnames('badge', shape, `badge-${color}`)
    
    return (
        <button className={className}>
            {children}
        </button>
    )
}