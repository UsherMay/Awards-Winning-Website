import React from 'react'

function ImageClipBox({ src, clipClass }) {
    return (
        <div className={clipClass}>
            <img src={src} alt={src}/>
        </div>
    )
}

export default ImageClipBox
