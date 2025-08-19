import React from "react";
import { Card } from "react-bootstrap";
import Name from "./components/Name";
import Price from "./components/Price";
import Description from "./components/Description";
import Image from "./components/Image";

function App() {
  const firstName = ""; // Mets "" pour tester sans prénom

  return (
    <div style={{ margin: "50px auto", maxWidth: "400px" }}>
      <Card style={{ padding: "10px", boxShadow: "0px 4px 10px rgba(0,0,0,0.2)" }}>
        <Image />
        <Card.Body>
          <Name />
          <Price />
          <Description />
        </Card.Body>
      </Card>

      <div style={{ textAlign: "center", marginTop: "20px" }}>
        {firstName ? (
          <>
            <h3>Bonjour, {firstName} !</h3>
            <img 
              src="https://via.placeholder.com/100" 
              alt="avatar" 
              style={{ borderRadius: "50%", marginTop: "10px" }} 
            />
          </>
        ) : (
          <h3>Bonjour !</h3>
        )}
      </div>
    </div>
  );
}

export default App;
