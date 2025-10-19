import { useState } from 'react';
import { Container, Typography, Button } from '@mui/material';
import { useNavigate } from 'react-router-dom';
import Navbar from '../components/navbar';
import API from '../api/axios';

export default function UploadReport() {
  const [file, setFile] = useState(null);
  const navigate = useNavigate();

  const handleUpload = async () => {
    const form = new FormData();
    form.append('file', file);
    await API.post('/files/upload', form);
    alert('Uploaded successfully!');
    navigate('/dashboard');
  };

  return (
    <>
      <Navbar />
      <Container sx={{ mt: 4 }}>
        <Typography variant="h5" gutterBottom>Upload Medical Report</Typography>
        <input type="file" onChange={(e) => setFile(e.target.files[0])} />
        <Button variant="contained" sx={{ ml: 2 }} onClick={handleUpload}>Upload</Button>
      </Container>
    </>
  );
}
