self.onmessage = (event) => {
  const data = event.data;
  self.postMessage(data.map((item) => item * 2));
};
