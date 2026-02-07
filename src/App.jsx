import "bootstrap/dist/css/bootstrap.min.css";
import "./assets/css/style.css";

import MyFooter from "./components/MyFooter";
import MyNavbar from "./components/MyNavbar";
import MyBody from "./components/MyBody";

function App() {
  return (
    <>
      <MyNavbar />
      <MyBody />
      <MyFooter />
    </>
  );
}

export default App;
