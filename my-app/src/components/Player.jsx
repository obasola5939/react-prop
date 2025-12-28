import React from 'react';
import { Card } from 'react-bootstrap';

const Player = ({ name, team, nationality, jerseyNumber, age, imageUrl }) => {
  // Inline styling for the Player component
  const cardStyle = {
    width: '18rem',
    margin: '20px',
    boxShadow: '0 4px 8px rgba(0,0,0,0.1)',
    transition: 'transform 0.3s',
    borderRadius: '15px',
    overflow: 'hidden'
  };

  const imageStyle = {
    height: '250px',
    objectFit: 'cover'
  };

  const titleStyle = {
    color: '#2c3e50',
    fontWeight: 'bold',
    fontSize: '1.2rem'
  };

  const infoStyle = {
    color: '#34495e',
    marginBottom: '8px'
  };

  const numberStyle = {
    position: 'absolute',
    top: '10px',
    right: '10px',
    backgroundColor: 'rgba(0,0,0,0.7)',
    color: 'white',
    borderRadius: '50%',
    width: '40px',
    height: '40px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontWeight: 'bold',
    fontSize: '1.2rem'
  };

  return (
    <Card style={cardStyle} className="player-card">
      <div style={{ position: 'relative' }}>
        <Card.Img 
          variant="top" 
          src={imageUrl} 
          style={imageStyle}
          alt={`${name} playing for ${team}`}
        />
        <div style={numberStyle}>#{jerseyNumber}</div>
      </div>
      <Card.Body>
        <Card.Title style={titleStyle}>{name}</Card.Title>
        <Card.Text style={infoStyle}>
          <strong>Team:</strong> {team}
        </Card.Text>
        <Card.Text style={infoStyle}>
          <strong>Nationality:</strong> {nationality}
        </Card.Text>
        <Card.Text style={infoStyle}>
          <strong>Age:</strong> {age}
        </Card.Text>
      </Card.Body>
    </Card>
  );
};

// Default props
Player.defaultProps = {
  name: "Unknown Player",
  team: "Unknown Team",
  nationality: "Unknown",
  jerseyNumber: 0,
  age: 0,
  imageUrl: "https://via.placeholder.com/300x400?text=Player+Image"
};

export default Player;