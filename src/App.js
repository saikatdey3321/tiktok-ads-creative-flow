// import logo from './logo.svg';
// import './App.css';

// function App() {
//   return (
//     <div className="App">
//       <header className="App-header">
//         <img src={logo} className="App-logo" alt="logo" />
//         <p>
//           Edit <code>src/App.js</code> and save to reload.
//         </p>
//         <a
//           className="App-link"
//           href="https://reactjs.org"
//           target="_blank"
//           rel="noopener noreferrer"
//         >
//           Learn React
//         </a>
//       </header>
//     </div>
//   );
// }

// export default App;


import { useState } from "react";
import OAuthConnect from "./components/OAuthConnect";
import AdForm from "./components/AdForm";

function App() {
  const [token, setToken] = useState(
    localStorage.getItem("tiktok_token")
  );

  return (
    <div style={{ padding: "20px", fontFamily: "Arial" }}>
      <h2>TikTok Ads Creative Flow</h2>

      {!token ? (
        <OAuthConnect onSuccess={setToken} />
      ) : (
        <>
          <p>✅ TikTok Ads account connected</p>
          <AdForm />
        </>
      )}
    </div>
  );
}

export default App;

