import React, {useRef, useState} from 'react'

function BentoTilt({children, className = ''}) {
    const [transformStyle, setTransformStyle] = useState("");
    const itemRef = useRef(null);
    const tiltMagnitude = 5;

    function handleMouseMove(event) {
        if(!itemRef.current) return;

        const {left, top, width, height} = itemRef.current.getBoundingClientRect();
        const relativeX = (event.clientX-left)/width;
        const relativeY = (event.clientY-top)/height;

        const tiltX = (relativeY - 0.5) * tiltMagnitude ;
        const tiltY = (relativeX - 0.5) * -tiltMagnitude ;

        const newTransform = `perspective(700px) rotateX(${tiltX}deg) rotateY(${tiltY}deg) scale3d(.95, .95, .95)`;
        setTransformStyle(newTransform);
    }

    function handleMouseLeave() {
        setTransformStyle('');
    }
    
    return (
        <div
            className={className}
            ref={itemRef}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            style={{transform: transformStyle}}
        >
            {children}
        </div>
    )
}

export default BentoTilt
