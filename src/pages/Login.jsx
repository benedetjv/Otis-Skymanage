import React, { useState } from "react";
import { Card, Form, Button } from "react-bootstrap";
import { FaUsers } from "react-icons/fa";
import "../css/Login.css";

const Login = () => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [credential, setCredential] = useState(""); // novo state

  const handleSubmit = (e) => {
    e.preventDefault();
    // Lógica de autenticação aqui (exemplo)
    console.log("Login attempt:", { username, password, credential });
    alert("Login funcionalidade a ser implementada!");
  };

  return (
    <div className="login-container">
      <Card className="login-card">
        <Card.Body className="d-flex flex-column align-items-center">
          <FaUsers size={40} style={{ color: "#041c44", marginBottom: "20px" }} />
          <Card.Title className="text-center mb-4">Login - OTIS Skymanage</Card.Title>
          <Form onSubmit={handleSubmit} className="w-100">

            {/* NOVA LABEL DE CREDENCIAL */}
            <Form.Group className="mb-3" controlId="formCredential">
              <Form.Label>Credencial</Form.Label>
              <Form.Control
                type="text"
                placeholder="Digite sua credencial"
                value={credential}
                onChange={(e) => setCredential(e.target.value)}
                required
              />
            </Form.Group>

            <Form.Group className="mb-3" controlId="formUsername">
              <Form.Label>Usuário</Form.Label>
              <Form.Control
                type="text"
                placeholder="Digite seu usuário"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                required
              />
            </Form.Group>

            <Form.Group className="mb-3" controlId="formPassword">
              <Form.Label>Senha</Form.Label>
              <Form.Control
                type="password"
                placeholder="Digite sua senha"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </Form.Group>

            <Button variant="custom" type="submit" className="w-100 mb-3">
              Entrar
            </Button>
            <p className="text-center text-muted">
              Esqueceu sua senha? <a href="/recuperar-senha">Recuperar</a>
            </p>
          </Form>
        </Card.Body>
      </Card>
    </div>
  );
};

export default Login;
