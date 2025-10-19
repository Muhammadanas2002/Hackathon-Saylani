import { useParams } from 'react-router-dom';
import { useState } from 'react';
import { Container, Typography, Button, Card, CardContent } from '@mui/material';
import API from '../api/axios';
import Navbar from '../components/navbar';

export default function ReportDetails() {
  const { id } = useParams();
  const [data, setData] = useState(null);

  const analyze = async () => {
    const res = await API.post('/ai/analyze', { fileId: id });
    setData(res.data);
  };

  return (
    <>
      <Navbar />
      <Container sx={{ mt: 4 }}>
        <Typography variant="h5">AI Report Summary</Typography>
        <Button variant="contained" sx={{ mt: 2 }} onClick={analyze}>Analyze Report</Button>
        {data && (
          <Card sx={{ mt: 3 }}>
            <CardContent>
              <Typography variant="h6">English Summary</Typography>
              <Typography>{data.summaryEnglish}</Typography>
              <Typography variant="h6" sx={{ mt: 2 }}>Roman Urdu</Typography>
              <Typography>{data.summaryRomanUrdu}</Typography>
            </CardContent>
          </Card>
        )}
      </Container>
    </>
  );
}
