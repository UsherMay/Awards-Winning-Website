import React, {useRef} from 'react'
import AnimatedTitle from "./AnimatedTitle.jsx";
import gsap from "gsap";
import RoundedCorners from "./RoundedCorners.jsx";
import Button from "./Button.jsx";

function Story() {
    const frameRef = useRef(null);

    function handleMouseLeave(){
        const element = frameRef.current;
        gsap.to(element, {
            duration: 0.3,
            rotationX: 0,
            rotationY: 0,
            ease: 'power1.inOut'
        })
    }

    function handleMouseMove(event){
        const {clientX, clientY} = event;
        const element = frameRef.current;
        const tiltMagnitude = 10;

        if(!element) return;

        const rect = element.getBoundingClientRect();
        const x = clientX - rect.left;
        const y = clientY - rect.top;

        const centerX = rect.width/2;
        const centerY = rect.height/2;

        const rotationX = ((y - centerY) / centerY) * -tiltMagnitude;
        const rotationY = ((x - centerX) / centerX) * tiltMagnitude;

        gsap.to(element, {
            duration: 0.3,
            rotationX,
            rotationY,
            transformPerspective: 500,
            ease: 'power1.inOut'
        })
    }


    return (
        <section id="story" className="min-h-dvh w-screen bg-black text-blue-50">
            <div className="flex size-full flex-col items-center py-10 pb-24">
                <p className="font-general text-sm uppercase md:text-[10px]">the multiversal ip world</p>
                <div className="relative size-full">
                    <AnimatedTitle
                        title="The St<b>o</b>ry of <br/>a hidden real<b>m</b>"
                        sectionId="#story"
                        containerClass="mt-5 pointer-events-none mix-blend-difference relative z-10"
                    />

                    <div className="story-img-container">
                        <div className="story-img-mask">
                            <div className="story-img-content">
                                <img
                                    ref={frameRef}
                                    src="/img/entrance.webp"
                                    alt="entrance"
                                    className="object-contain"

                                    onMouseEnter={handleMouseLeave}
                                    onMouseLeave={handleMouseLeave}
                                    onMouseUp={handleMouseLeave}
                                    onMouseMove={handleMouseMove}
                                />
                            </div>
                        </div>

                        <RoundedCorners/>
                    </div>

                </div>
                <div className="-mt-80 flex w-full justify-center md:-mt-64 md:me-44 md:justify-end">
                    <div className="flex h-full w-fit flex-col items-center md:items-start">
                        <p className="mt-3 max-w-sm text-center font-circular-web text-violet-50 md:text-start">
                            Where realms converge, lies Zentry and the boundless pillar.
                            Discover its secrets and shape your fate amidst infinite
                            opportunities.
                        </p>

                        <Button
                            id="realm-btn"
                            title="discover prologue"
                            containerClass="mt-5"
                        />
                    </div>
                </div>
            </div>
        </section>
    )
}

export default Story
