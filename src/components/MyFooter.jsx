import { Container, Row, Col, Button } from "react-bootstrap";
import { FaFacebookF, FaInstagram, FaTwitter, FaYoutube } from "react-icons/fa";

const MyFooter = () => {
  return (
    <footer className="myFooter">
      <Container fluid className="footer-container">
        <div className="mb-4">
          <FaFacebookF size={24} className="icona" />
          <FaInstagram size={24} className="icona" />
          <FaTwitter size={24} className="icona" />
          <FaYoutube size={24} className="icona" />
        </div>

        <Row>
          <Col xs={6} md={3} className="mb-3 d-flex flex-column gap-2">
            <a href="#" className="link">
              Audio and Subtitles
            </a>
            <a href="#" className="link">
              Media Center
            </a>
            <a href="#" className="link">
              Privacy
            </a>
            <a href="#" className="link">
              Contact Us
            </a>
          </Col>
          <Col xs={6} md={3} className="mb-3 d-flex flex-column gap-2">
            <a href="#" className="link">
              Audio Description
            </a>
            <a href="#" className="link">
              Investor Relations
            </a>
            <a href="#" className="link">
              Legal Notices
            </a>
          </Col>
          <Col xs={6} md={3} className="mb-3 d-flex flex-column gap-2">
            <a href="#" className="link">
              Help Center
            </a>
            <a href="#" className="link">
              Jobs
            </a>
            <a href="#" className="link">
              Cookie Preferences
            </a>
          </Col>
          <Col xs={6} md={3} className="mb-3 d-flex flex-column gap-2">
            <a href="#" className="link">
              Gift Cards
            </a>
            <a href="#" className="link">
              Terms of Use
            </a>
            <a href="#" className="link">
              Corporate Information
            </a>
          </Col>
        </Row>

        <div>© 1997-2026 Netflix, Inc.</div>
      </Container>
    </footer>
  );
};

export default MyFooter;
