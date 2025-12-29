import { useEffect, useState } from "react";

function App() {
  const [data, setData] = useState([]);
  const [processedData, setProcessedData] = useState([]);

  useEffect(() => {
    if ("serviceWorker" in navigator) {
      navigator.serviceWorker.register("/serviceworker.js");
    }

    fetch("./data.json")
      .then((response) => response.json())
      .then((data) => {
        setData(data);
        const worker = new Worker(new URL("./dataworker.js", import.meta.url));
        worker.postMessage(data);
        worker.onmessage = (event) => {
          setProcessedData(event.data);
          worker.terminate();
        };
      });
  }, []);

  return (
    <div>
      <h1>Data Processing with Web Workers</h1>
      <div style={{ display: "flex", gap: "20px" }}>
        <div>
          <h2>Original Data</h2>
          <ul>
            {data.map((item, index) => (
              <li key={index}>{item}</li>
            ))}
          </ul>
        </div>
        <div>
          <h2>Processed Data (Multiplied by 2)</h2>
          <ul>
            {processedData.map((item, index) => (
              <li key={index}>{item}</li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}

export default App;
