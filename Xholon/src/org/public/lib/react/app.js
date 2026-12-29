import React from "react"
import confetti from "confetti"
import { html } from 'htm/react';

const App = () => {
  function onMouseMove(e /*: MouseEvent*/) {
    confetti({
      particleCount: 5,
      origin: {
        x: e.pageX / window.innerWidth,
        y: (e.pageY + 20) / window.innerHeight,
      }
    })
  }

  return html`
    <div onMouseMove=${{onMouseMove}}>
      <h1>Hello React! ⚛️</h1>
      <p>Building user interfaces.</p>
    </div>
  `;
}

export default App
