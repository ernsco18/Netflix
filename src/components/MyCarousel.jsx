import { Component } from "react";
import { Carousel, Row, Col, Container, Spinner } from "react-bootstrap";

const filmAPI = "https://www.omdbapi.com/?apikey=f23741ee&s=";

class MyCarousel extends Component {
  state = {
    films: [],
    loading: true,
  };

  componentDidMount() {
    fetch(filmAPI + this.props.searchQuery)
      .then((res) => {
        if (res.ok) return res.json();
        else throw new Error("Errore");
      })
      .then((data) => {
        this.setState({
          films: data.Search,
          loading: false,
        });
      })
      .catch((err) => {
        console.log("Errore: " + err);
      });
  }

  render() {
    return (
      <Container fluid className="myContainer overflow-visible">
        <Carousel indicators={false} className="mb-5" interval={null}>
          <Carousel.Item className="overflow-visible">
            <Row className="flex-nowrap g-2 overflow-visible mx-0" xs={3} md={4} lg={5}>
              {this.state.films.slice(0, 5).map((film) => (
                <Col key={film.imdbID} className="px-1">
                  <img src={film.Poster} alt={film.Title} className="anteprima" style={{ cursor: "pointer" }} />
                </Col>
              ))}
            </Row>
          </Carousel.Item>

          <Carousel.Item className="overflow-visible">
            <Row className="flex-nowrap g-2 overflow-visible mx-0" xs={3} md={4} lg={5}>
              {this.state.films.slice(5, 10).map((film) => (
                <Col key={film.imdbID} className="px-1">
                  <img src={film.Poster} alt={film.Title} className="anteprima" style={{ cursor: "pointer" }} />
                </Col>
              ))}
            </Row>
          </Carousel.Item>
        </Carousel>
      </Container>
    );
  }
}

export default MyCarousel;
