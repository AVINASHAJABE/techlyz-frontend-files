import React from 'react';
import './staticstyles/Aptitude.css';

const AptitudeTestGuide = () => {
  return (
    <div className="aptitude-container">
      <h1>Aptitude Test</h1>
      <p>
        An aptitude test is designed to test an individual's propensity to succeed in a given activity. 
        It evaluates talent/ability/potential to perform certain tasks. Although prior subject knowledge 
        isn't required, focused learning and practice greatly improve performance.
      </p>

      <section>
        <h2>A) Quantitative Aptitude</h2>
        <p>
          Measures numerical ability and accuracy in mathematical calculations including arithmetic, graphs, 
          percentage analysis, and reasoning.
        </p>
        <div className="example">
          <strong>Question:</strong> A bag contains 2 yellow, 3 green and 2 blue balls. Two balls are drawn at random. What is the probability that none of the balls drawn is blue?<br />
          <strong>Answer:</strong> 10/21<br />
          <strong>Explanation:</strong> Total balls = 7<br />
          Ways to draw 2 = 7C2<br />
          Non-blue = 5 → Ways = 5C2<br />
          Probability = 5C2 / 7C2 = <strong>10/21</strong>
        </div>
      </section>

      <section>
        <h2>B) Verbal Ability</h2>
        <p>
          Tests grammar, analogies, sentence completion, and comprehension. Focuses on constructive thinking over vocabulary.
        </p>
        <div className="example">
          <strong>Question:</strong> PAIN : SEDATIVE<br />
          <strong>Options:</strong><br />
          Comfort : stimulant<br />
          Grief : consolation<br />
          Trance : narcotic<br />
          Ache : extraction<br />
          <strong>Answer:</strong> Grief : Consolation
        </div>
      </section>

      <section>
        <h2>C) Logical Reasoning</h2>
        <p>
          Uses rational and systematic steps to reach a conclusion. Includes verbal and non-verbal types.
        </p>
        <div className="example">
          <strong>Verbal Example:</strong><br />
          Dan is Joshua's son and Guy's brother. Margaret is Guy's mother and Judy's daughter.<br />
          <strong>Answer:</strong> Margaret is Dan's mother.
        </div>
      </section>

      <section>
        <h2>D) Data Interpretation</h2>
        <p>
          Assigns meaning to data and draws conclusions from it. Includes tables, graphs, and charts.
        </p>
        <div className="example">
          <strong>Question:</strong> What is the average amount of interest per year during this period?<br />
          <strong>Answer:</strong> Rs. 36.66 lakhs
        </div>
      </section>

      <section>
        <h2>E) Data Sufficiency</h2>
        <p>
          Tests understanding of principles rather than calculation. Determines if given statements are enough to solve a problem.
        </p>
        <div className="example">
          <strong>Question:</strong> What was the selling price of the house?<br />
          <em>Statements:</em><br />
          1) Selling price minus commission was $84,600.<br />
          2) Selling price was 250% of $36,000.<br />
          <strong>Answer:</strong> Each statement alone is sufficient (Option 4).
        </div>
      </section>

      <section>
        <h2>Tips for Cracking Aptitude Tests</h2>
        <ul className="tips">
          <li>Practice mock tests from Indiabix, Testbook, PrepInsta, HackerRank.</li>
          <li>Work on speed & accuracy—solve questions with a timer.</li>
          <li>Learn shortcuts & tricks for math problems.</li>
          <li>Read each question carefully.</li>
          <li>Use coding platforms to enhance technical aptitude.</li>
        </ul>
      </section>
    </div>
  );
};

export default AptitudeTestGuide;
