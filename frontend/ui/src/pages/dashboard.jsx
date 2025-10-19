import { useEffect, useState } from 'react';
import { Container, Typography, Button, Card, CardContent } from '@mui/material';
import { useNavigate } from 'react-router-dom';
import API from '../api/axios';
import Navbar from '../components/navbar';

export default function Dashboard() {
  const [files, setFiles] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    API.get('/files/me').then(res => setFiles(res.data));
  }, []);

  return (
    <>
      <Navbar />
      <Container sx={{ mt: 4 }}>
        <Typography variant="h5" gutterBottom>Your Reports</Typography>
        <Button variant="contained" onClick={() => navigate('/upload')}>Upload New</Button>
        {files.map((f) => (
          <Card key={f._id} sx={{ mt: 2 }}>
            <CardContent>
              <Typography>{f.fileName}</Typography>
              <Button onClick={() => navigate(`/report/${f._id}`)}>View</Button>
            </CardContent>
          </Card>
        ))}
      </Container>
    </>
  );
}
