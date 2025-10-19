import { useForm } from 'react-hook-form';
import { Container, Box, TextField, Button, Typography, Link } from '@mui/material';
import { useNavigate } from 'react-router-dom';
import API from '../api/axios';

export default function Register() {
  const { register, handleSubmit } = useForm();
  const navigate = useNavigate();

  const onSubmit = async (data) => {
    try {
      const res = await API.post('/auth/register', data);
      localStorage.setItem('token', res.data.token);
      navigate('/login');
    } catch {
      alert('Registration failed');
    }
  };

  return (
    <Container maxWidth="xs">
      <Box sx={{ mt: 8, display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
        <Typography variant="h5" gutterBottom>Register - HealthMate</Typography>
        <Box component="form" onSubmit={handleSubmit(onSubmit)} sx={{ width: '100%' }}>
          <TextField fullWidth label="Name" margin="normal" {...register('name')} />
          <TextField fullWidth label="Email" margin="normal" {...register('email')} />
          <TextField fullWidth label="Password" type="password" margin="normal" {...register('password')} />
          <Button fullWidth variant="contained" color="primary" type="submit" sx={{ mt: 2 }}>Register</Button>
          <Typography align="center" sx={{ mt: 2 }}>
            Already have an account? <Link href="/login">Login</Link>
          </Typography>
        </Box>
      </Box>
    </Container>
  );
}
