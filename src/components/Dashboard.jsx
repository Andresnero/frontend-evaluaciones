import React from "react";
import { Drawer, List, ListItem, ListItemText, Box, AppBar, Toolbar, Typography, Avatar } from "@mui/material";

const Sidebar = ({ onSelect }) => {
  const menuItems = [
    { text: "Inicio", value: "dashboard" },
    { text: "Usuarios", value: "users" },
    { text: "Evaluaciones", value: "evaluations" },
    { text: "Autoevaluaciones", value: "selfEvaluations" },
    { text: "Resultados", value: "results" },
    { text: "Configuración", value: "settings" },
    { text: "Soporte", value: "support" },
    { text: "Cerrar Sesión", value: "logout" },
  ];

  return (
    <Drawer variant="permanent" sx={{ width: 220, flexShrink: 0 }}>
      <Box sx={{ width: 220, bgcolor: "#f0f0f0", height: "100vh" }}>
        <List>
          {menuItems.map((item, index) => (
            <ListItem button key={index} onClick={() => onSelect(item.value)}>
              <ListItemText primary={item.text} />
            </ListItem>
          ))}
        </List>
      </Box>
    </Drawer>
  );
};

const DashboardLayout = () => {
  return (
    <Box display="flex">
      {/* Sidebar */}
      <Sidebar onSelect={(value) => console.log("Seleccionado:", value)} />

      {/* Contenido principal */}
      <Box flexGrow={1}>
        <AppBar position="static" sx={{ bgcolor: "#ccc", color: "black" }}>
          <Toolbar>
            <Typography variant="h6" sx={{ flexGrow: 1 }}>
              Panel de Administración
            </Typography>
            <Avatar sx={{ bgcolor: "gray", mr: 1 }}>JP</Avatar>
            <Typography variant="body1">Juanito Pérez</Typography>
          </Toolbar>
        </AppBar>

        <Box p={3}>
          <Typography variant="h5">Listado de usuarios</Typography>
          {/* Aquí meteremos las tablas y gráficos */}
        </Box>
      </Box>
    </Box>
  );
};

export default DashboardLayout;
