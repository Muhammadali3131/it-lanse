import React from "react";
import "./About.scss";
import { Abouts } from "../../static";

const About = () => {
  return (
    <section className="about">
      <div className="container">
        <div className="about-wrapper">
          {Abouts?.map((item) => {
            return (
              <div className="about-card" key={item.id}>
                <div className="about-img">
                  <img src={item.img} alt="" />
                </div>
                <div className="about-body">
                  <h2>{item.title}</h2>
                  <p>{item.description}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default About;
