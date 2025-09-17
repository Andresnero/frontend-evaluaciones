import React from "react";
import { Card, CardContent, TextField, Button, Typography, Box } from "@mui/material";

const ResetPassword = () => {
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
          <Typography variant="h6" align="center" gutterBottom>
            Recuperar Contraseña
          </Typography>
          <TextField 
            label="Correo electrónico" 
            variant="outlined" 
            fullWidth 
            margin="normal" 
          />
          <Button 
            variant="contained" 
            color="primary" 
            fullWidth 
            sx={{ mt: 2 }}
          >
            Enviar enlace de recuperación
          </Button>
        </CardContent>
      </Card>
    </Box>
  );
};

export default ResetPassword;
