import React, { useState } from 'react';
import {
  Box,
  Button,
  Container,
  TextField,
  Typography,
  Paper,
  InputAdornment,
  IconButton,
  Card,
  CardMedia,
} from '@mui/material';
import ContentCopyIcon from '@mui/icons-material/ContentCopy';
import { useIntl } from 'react-intl';

const UrlShortener: React.FC = () => {
  const [url, setUrl] = useState<string>('');
  const [shortenedUrl, setShortenedUrl] = useState<string>('');
  const { formatMessage } = useIntl();

  const handleShorten = () => {
    // In a real application, this would call an API
    // For now, we'll just simulate a shortened URL
    if (url) {
      setShortenedUrl(`https://cln.psu.ac.th/${Math.random().toString(36).substring(2, 8)}`);
    }
  };

  const handleCopy = () => {
    if (shortenedUrl) {
      navigator.clipboard.writeText(shortenedUrl);
      // In a real app, you would show a toast notification here
    }
  };

  return (
    <Container maxWidth="sm" sx={{ py: 5 }}>
      <Typography 
        variant="h4" 
        component="h1" 
        align="center" 
        gutterBottom
        sx={{ fontWeight: 'bold' }}
      >
        Shorten your links
      </Typography>
      
      <Box sx={{ mt: 3 }}>
        <TextField
          fullWidth
          placeholder="Paste a link here"
          variant="outlined"
          value={url}
          onChange={(e) => setUrl(e.target.value)}
          sx={{ mb: 2 }}
        />
        
        <Box sx={{ display: 'flex', justifyContent: 'center' }}>
          <Button
            variant="contained"
            color="primary"
            onClick={handleShorten}
            disabled={!url}
            sx={{ 
              minWidth: 120,
              fontWeight: 'bold',
              textTransform: 'none'
            }}
          >
            Shorten
          </Button>
        </Box>
      </Box>

      {shortenedUrl && (
        <Box sx={{ mt: 4 }}>
          <Typography 
            variant="h6" 
            component="h2" 
            gutterBottom
            sx={{ fontWeight: 'bold' }}
          >
            Your shortened link
          </Typography>
          
          <TextField
            fullWidth
            value={shortenedUrl}
            InputProps={{
              endAdornment: (
                <InputAdornment position="end">
                  <IconButton onClick={handleCopy} edge="end">
                    <ContentCopyIcon />
                  </IconButton>
                </InputAdornment>
              ),
            }}
            sx={{ mb: 2 }}
          />
          
          <Card sx={{ maxWidth: 300, margin: '0 auto' }}>
            <CardMedia
              component="img"
              height="300"
              image="https://lh3.googleusercontent.com/aida-public/AB6AXuBI_khwJLL4m3VJvU9-gDjkB-o3hL4bet494Dkc0ixKMdocag8LmkLUGXu-cOr80dA7XTfeCVnERCO2b-fiO3uHhE2ykon0LW3w7elmxfr4Kb7R1NrJ5rHuGEZkTo3dcCV8DqqUpzP09uW8ehi_ewkZKV9m49Z4w5swh9GTwD1V9c5TZ4FAWNUGisoiYHc54oCEkeXu5Ne-uuu2l2vpeMuUb6ufLZMFh6dg6Q71UDE3kMh6YK8BTVbhxso6Z_aqer0OhWnBd3o9IH0"
              alt="QR Code"
            />
          </Card>
        </Box>
      )}
    </Container>
  );
};

export default UrlShortener;