import React from "react";
import Hero from "./components/Hero";
import HighLights from "./components/HighLights";
import NavBar from "./components/NavBar";
import Model from "./components/Model";

const App = () => {
  return (
    <main className="bg-black">
      <NavBar />
      <Hero />
      <HighLights />
      <Model />
    </main>
  )
}

export default App
