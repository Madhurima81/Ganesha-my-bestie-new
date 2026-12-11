import React, { useState, useRef, useEffect } from 'react';
import useCookingGesture from '../game3-cooking/useCookingGesture';
import { sfx } from '../../../lib/audio/sfx';
import diya from './assets/images/diya_golden_ornate.png';

const ROUNDS = 3;

// The end of Puja Prep: the child circles the lamp three times in front of their own mandap.
export default function AartiMoment({ onDone }) {
  const [rounds, setRounds] = useState(0);
  const count = useRef(0);
  const timer = useRef(null);
  const gesture = useCookingGesture();
  useEffect(() => () => clearTimeout(timer.current), []);

  const circle = () => {
    if (count.current >= ROUNDS) return;
    count.current += 1;
    setRounds(count.current);
    sfx.play(count.current === ROUNDS ? 'celebration' : 'templeBell');
    if (count.current === ROUNDS) timer.current = setTimeout(onDone, 2000);
  };

  return (
    <div className="mandap-aarti">
      <p className="mandap-aarti-text" aria-live="polite">
        {rounds >= ROUNDS ? 'Ganesha is happy with your puja!'
          : rounds ? `${rounds} of ${ROUNDS} circles` : 'Aarti time! Move the lamp in a circle'}
      </p>
      <button type="button" className="mandap-aarti-lamp" aria-label="Aarti lamp" {...gesture('circle', circle)}>
        <img src={diya} alt="" draggable={false} />
      </button>
    </div>
  );
}
