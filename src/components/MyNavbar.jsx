import { Navbar, Nav, Container, NavDropdown } from "react-bootstrap";
import { FaSearch, FaBell } from "react-icons/fa";
import NetflixLogo from "../assets/netflix_logo.png";
import Avatar from "../assets/avatar.png";

const MyNavbar = () => {
  return (
    <Navbar collapseOnSelect expand="lg" className="Mynavbar">
      <Container fluid>
        <Navbar.Brand href="#">
          <img src={NetflixLogo} alt="logo" />
        </Navbar.Brand>

        <Navbar.Toggle aria-controls="responsive-navbar-nav" />

        <Navbar.Collapse id="responsive-navbar-nav">
          <Nav className="me-auto">
            <Nav.Link href="#">Home</Nav.Link>
            <Nav.Link href="#">TV Shows</Nav.Link>
            <Nav.Link href="#">Films</Nav.Link>
            <Nav.Link href="#">Aggiunti di Recente</Nav.Link>
            <Nav.Link href="#">My List</Nav.Link>
          </Nav>

          <div className="navbar-icons">
            <FaSearch />
            <span className="d-none d-sm-inline">KIDS</span>
            <FaBell />

            <NavDropdown title={<img src={Avatar} className="avatar" alt="Avatar" />} align="end">
              <NavDropdown.Item href="#settings">Settings</NavDropdown.Item>
              <NavDropdown.Item href="#account">Profilo</NavDropdown.Item>
              <NavDropdown.Item href="#help">Help</NavDropdown.Item>
              <NavDropdown.Divider />
              <NavDropdown.Item href="#logout">Logout</NavDropdown.Item>
            </NavDropdown>
          </div>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
};

export default MyNavbar;
