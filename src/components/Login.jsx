import React, { useState } from "react";
import { Card, CardContent, TextField, Button, Typography, Link, Box, Alert } from "@mui/material";
import { useNavigate } from "react-router-dom";

const Login = () => {
  const navigate = useNavigate();

  // estados para usuario/contraseña
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  // credenciales simuladas
  const validUser = "admin";
  const validPass = "1234";

  const handleLogin = () => {
    if (username === validUser && password === validPass) {
      // login correcto → al dashboard
      navigate("/dashboard");
    } else {
      setError("Usuario o contraseña incorrectos");
    }
  };

  return (
    <Box 
      display="flex" 
      justifyContent="center" 
      alignItems="center" 
      minHeight="100vh" 
      bgcolor="#f5f5f5"
    >
      <Card sx={{ width: 400, p: 3, borderRadius: 3, boxShadow: 4 }}>
        <CardContent>
          <Typography variant="h5" align="center" gutterBottom>
            Iniciar Sesión
          </Typography>

          {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}

          <TextField 
            label="Usuario" 
            variant="outlined" 
            fullWidth 
            margin="normal" 
            value={username}
            onChange={(e) => setUsername(e.target.value)}
          />
          <TextField 
            label="Contraseña" 
            type="password" 
            variant="outlined" 
            fullWidth 
            margin="normal" 
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          <Box display="flex" justifyContent="space-between" alignItems="center" mt={2}>
            <Link href="/reset-password" underline="hover" variant="body2">
              ¿Olvidaste tu contraseña?
            </Link>
            <Button variant="contained" color="primary" onClick={handleLogin}>
              Ingresar
            </Button>
          </Box>
        </CardContent>
      </Card>
    </Box>
  );
};

export default Login;
