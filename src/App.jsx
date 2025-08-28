import React from "react";
import Header from "./components/header/Header";
import Hero from "./components/hero/Hero";
import About from "./components/about/About";
import Question from "./components/questions/Question";
import Contact from "./components/contact/Contact";

const App = () => {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <About />
        <Question />
        <Contact />
      </main>
    </>
  );
};

export default App;
