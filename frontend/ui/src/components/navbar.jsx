import { AppBar, Toolbar, Typography, Button } from '@mui/material';
import { useNavigate } from 'react-router-dom';

export default function Navbar() {
  const navigate = useNavigate();

  const logout = () => {
    localStorage.removeItem('token');
    navigate('/login');
  };

  return (
    <AppBar position="static" color="primary">
      <Toolbar sx={{ justifyContent: 'space-between' }}>
        <Typography variant="h6" onClick={() => navigate('/dashboard')} sx={{ cursor: 'pointer' }}>
          💚 HealthMate
        </Typography>
        <div>
          <Button color="inherit" onClick={() => navigate('/dashboard')}>Dashboard</Button>
          <Button color="inherit" onClick={() => navigate('/vitals')}>Vitals</Button>
          <Button color="inherit" onClick={logout}>Logout</Button>
        </div>
      </Toolbar>
    </AppBar>
  );
}
