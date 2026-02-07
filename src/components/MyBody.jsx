import MyCarousel from "./MyCarousel";
import MyHeader from "./MyHeader";
import { Container } from "react-bootstrap";

const MyBody = () => {
  return (
    <Container className="m-0 w-100" fluid>
      <MyHeader />
      <h2 className="text-white fs-4 mb-3 ps-5">Twilight</h2>
      <MyCarousel searchQuery="Twilight" />
      <h2 className="text-white fs-4 mb-3 ps-5">Lord of The Rings</h2>
      <MyCarousel searchQuery="lord+of+the+rings" />
      <h2 className="text-white fs-4 mb-3 ps-5">Hunger Games</h2>
      <MyCarousel searchQuery="hunger+games" />
    </Container>
  );
};

export default MyBody;
