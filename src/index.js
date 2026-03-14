import React from 'react';
import ReactDOM from 'react-dom/client';
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './styles.css';

import App from './App2';

/**You won’t be editing this file during the tutorial but it is the bridge between the component you created in the App.js file and the web browser. */

/**Lines 1-5 bring all the necessary pieces together:

React
React’s library to talk to web browsers (React DOM)
the styles for your components
the component you created in App.js.

*****The remainder of the file brings all the pieces together and injects the final product into index.html in the public folder. */

// eslint-disable-next-line no-undef
const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  // eslint-disable-next-line react/jsx-no-undef
  <React.StrictMode>
    <App />
  </React.StrictMode>
);