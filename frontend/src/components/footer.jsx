import React from "react";
import { Container, Row, Col } from "react-bootstrap";

function Footer(props) {
  return (
    <footer>
      <Container className="py-4">
        <Row className="gy-3">
          <Col md={4} className="footer-col">
            <h5>Storefront</h5>
            <div className="text-muted">Developed by Suyash Bhattarai</div>
          </Col>
          <Col md={4} className="footer-col">
            <h5>Shop</h5>
            <div><a className="footer-link" href="#">New arrivals</a></div>
            <div><a className="footer-link" href="#">Best sellers</a></div>
            <div><a className="footer-link" href="#">Gift cards</a></div>
          </Col>
          <Col md={4} className="footer-col">
            <h5>Support</h5>
            <div><a className="footer-link" href="#">Help center</a></div>
            <div><a className="footer-link" href="#">Shipping & returns</a></div>
            <div><a className="footer-link" href="#">Privacy policy</a></div>
          </Col>
        </Row>
        <Row>
          <Col className="text-center pt-3 text-muted">© {new Date().getFullYear()} Storefront</Col>
        </Row>
      </Container>
    </footer>
  );
}

export default Footer;
