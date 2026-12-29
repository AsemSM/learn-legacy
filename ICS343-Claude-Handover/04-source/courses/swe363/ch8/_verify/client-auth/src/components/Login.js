import { Form, Button, Alert } from "react-bootstrap";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { login } from "../MessageApi";
function Login() {
   const navigate = useNavigate();
   const [inputs, setInputs] = useState({ username: "", password: "" });
   const [error, setError] = useState("");
   function handleChange(name, value) {
      setInputs(values => ({ ...values, [name]: value }));
   }
   async function handleSubmit(event) {
      event.preventDefault();
      const ok = await login(inputs.username, inputs.password);
      if (ok) {
         navigate("/");
      }
      else {
         setError("Bad username or password");
      }
   }
   return (
      <Form onSubmit={handleSubmit}>
         {error && <Alert variant="danger">{error}</Alert>}
         <Form.Group className="mb-3" controlId="username">
            <Form.Label>Username</Form.Label>
            <Form.Control type="text"
               value={inputs.username}
               onChange={(e) => handleChange("username", e.target.value)} />
         </Form.Group>
         <Form.Group className="mb-3" controlId="password">
            <Form.Label>Password</Form.Label>
            <Form.Control type="password"
               value={inputs.password}
               onChange={(e) => handleChange("password", e.target.value)} />
         </Form.Group>
         <Button variant="primary" type="submit">
            Login
         </Button>
      </Form>
   );
}
export default Login;
