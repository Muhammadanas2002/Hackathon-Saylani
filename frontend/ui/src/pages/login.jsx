import { useForm } from 'react-hook-form';
import { Container, Box, TextField, Button, Typography, Link } from '@mui/material';
import { useNavigate } from 'react-router-dom';
import API from '../api/axios';

export default function Login() {
  const { register, handleSubmit } = useForm();
  const navigate = useNavigate();

  const onSubmit = async (data) => {
    try {
      const res = await API.post('/auth/login', data);
      localStorage.setItem('token', res.data.token);
      navigate('/dashboard');
    } catch {
      alert('Invalid credentials');
    }
  };

  return (
    <Container maxWidth="xs">
      <Box sx={{ mt: 8, display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
        <Typography variant="h5" gutterBottom>Login - HealthMate</Typography>
        <Box component="form" onSubmit={handleSubmit(onSubmit)} sx={{ width: '100%' }}>
          <TextField fullWidth label="Email" margin="normal" {...register('email')} />
          <TextField fullWidth label="Password" type="password" margin="normal" {...register('password')} />
          <Button fullWidth variant="contained" color="primary" type="submit" sx={{ mt: 2 }}>Login</Button>
          <Typography align="center" sx={{ mt: 2 }}>
            Don’t have an account? <Link href="/register">Register</Link>
          </Typography>
        </Box>
      </Box>
    </Container>
  );
}
