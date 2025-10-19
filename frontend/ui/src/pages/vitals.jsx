import { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { Container, Typography, TextField, Button, Card, CardContent } from '@mui/material';
import Navbar from '../components/navbar';
import API from '../api/axios';

export default function Vitals() {
  const { register, handleSubmit, reset } = useForm();
  const [vitals, setVitals] = useState([]);

  const fetchVitals = async () => {
    const res = await API.get('/vitals/me');
    setVitals(res.data);
  };

  const onSubmit = async (data) => {
    await API.post('/vitals/add', data);
    reset();
    fetchVitals();
  };

  useEffect(() => { fetchVitals(); }, []);

  return (
    <>
      <Navbar />
      <Container sx={{ mt: 4 }}>
        <Typography variant="h5" gutterBottom>Manual Vitals</Typography>
        <form onSubmit={handleSubmit(onSubmit)}>
          <TextField type="date" {...register('date')} sx={{ mr: 2 }} />
          <TextField label="BP" {...register('bp')} sx={{ mr: 2 }} />
          <TextField label="Sugar" {...register('sugar')} sx={{ mr: 2 }} />
          <TextField label="Weight" {...register('weight')} sx={{ mr: 2 }} />
          <Button variant="contained" type="submit">Add</Button>
        </form>

        {vitals.map((v) => (
          <Card key={v._id} sx={{ mt: 2 }}>
            <CardContent>
              <Typography>Date: {new Date(v.date).toLocaleDateString()}</Typography>
              <Typography>BP: {v.bp} | Sugar: {v.sugar} | Weight: {v.weight}</Typography>
            </CardContent>
          </Card>
        ))}
      </Container>
    </>
  );
}
