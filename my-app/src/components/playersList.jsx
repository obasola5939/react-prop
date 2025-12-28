import React from 'react';
import player from './player';
import players from '../players';
import { Container, Row, Col } from 'react-bootstrap';

const PlayersList = () => {
  const containerStyle = {
    padding: '20px',
    backgroundColor: '#ecf0f1',
    minHeight: '100vh'
  };

  const titleStyle = {
    textAlign: 'center',
    margin: '30px 0',
    color: '#2c3e50',
    fontSize: '2.5rem',
    fontWeight: 'bold'
  };

  return (
    <Container fluid style={containerStyle}>
      <h1 style={titleStyle}>⚽ FIFA Player Cards Collection</h1>
      <Row className="justify-content-center">
        {players.map((player, index) => (
          <Col key={index} xs={12} sm={6} md={4} lg={3} className="mb-4">
            <Player {...player} />
          </Col>
        ))}
      </Row>
    </Container>
  );
};

export default PlayersList;