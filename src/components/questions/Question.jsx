import React from "react";
import "./Question.scss";
import { Questions } from "../../static";



const Faq = () => {
  return (
    <section className="question">
      <h2 className="question-title">Часто задаваемые вопросы</h2>
      <div className="question-list">
        {Questions.map((item, index) => (
          <div key={index} className="question-item">
            <div className="question-question">
              <span>{item.question}</span>
              <span className="question-icon">+</span>
            </div>
            <div className="question-answer">
              <p>{item.answer}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Faq;
