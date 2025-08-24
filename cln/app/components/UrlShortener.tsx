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
  CircularProgress,
  Alert,
} from '@mui/material';
import ContentCopyIcon from '@mui/icons-material/ContentCopy';
import { useIntl } from 'react-intl';
import { linkService } from '../services/linkService';
import type { LinkEntry } from '../types/link';
import { useToastStore } from '../stores/toast';

const UrlShortener: React.FC = () => {
  const [url, setUrl] = useState<string>('');
  const [shortenedUrl, setShortenedUrl] = useState<string>('');
  const [qrCodeUrl, setQrCodeUrl] = useState<string>('');
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string>('');
  const { formatMessage } = useIntl();
  const showToast = useToastStore((state) => state.showToast);

  const handleShorten = async () => {
    if (!url) return;
    
    setLoading(true);
    setError('');
    
    try {
      // Validate URL format
      try {
        new URL(url);
      } catch {
        setError('Please enter a valid URL');
        setLoading(false);
        return;
      }
      
      // Call API to create shortened link
      const linkData = await linkService.createLink({ originalUrl: url });
      
      // Construct the shortened URL
      const shortUrl = `${window.location.origin}/${linkData.shortCode}`;
      setShortenedUrl(shortUrl);
      
      // Set QR code URL - assuming the API provides a way to generate QR codes
      // This might need to be updated based on how the API actually generates QR codes
      setQrCodeUrl(`${window.location.origin}/qr/${linkData.shortCode}`);
      
      showToast('Link shortened successfully!', 'success');
    } catch (err: any) {
      console.error('Failed to shorten URL:', err);
      setError(err.response?.data?.message || 'Failed to shorten URL. Please try again.');
      showToast('Failed to shorten URL. Please try again.', 'error');
    } finally {
      setLoading(false);
    }
  };

  const handleCopy = () => {
    if (shortenedUrl) {
      navigator.clipboard.writeText(shortenedUrl);
      showToast('Copied to clipboard!', 'success');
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
          disabled={loading}
        />
        
        {error && (
          <Alert severity="error" sx={{ mb: 2 }}>
            {error}
          </Alert>
        )}
        
        <Box sx={{ display: 'flex', justifyContent: 'center' }}>
          <Button
            variant="contained"
            color="primary"
            onClick={handleShorten}
            disabled={!url || loading}
            sx={{ 
              minWidth: 120,
              fontWeight: 'bold',
              textTransform: 'none'
            }}
          >
            {loading ? <CircularProgress size={24} /> : 'Shorten'}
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
            inputProps={{
              readOnly: true,
            }}
          />
          
          <Card sx={{ maxWidth: 300, margin: '0 auto' }}>
            <CardMedia
              component="img"
              height="300"
              image={qrCodeUrl || `${window.location.origin}/qr/default`}
              alt="QR Code"
              onError={(e) => {
                // Fallback to default QR code if the specific one fails to load
                (e.target as HTMLImageElement).src = `${window.location.origin}/qr/default`;
              }}
            />
          </Card>
        </Box>
      )}
    </Container>
  );
};

export default UrlShortener;