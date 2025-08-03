import React from 'react'
import Hero from "./components/Hero.jsx";

export default function App(){
    return (
        <main className="relative min-h-screen w-screen overflow-x-hidden">
            {/*<h1 className="text-5xl text-orange-500 font-bold">Welcome To Awards</h1>*/}
            <Hero />
            <section className="z-0 min-h-screen bg-blue-500"/>
        </main>
    )
}
