import { useEffect, useState } from 'react';
import { Alert, CircularProgress, Stack } from '@mui/material';
import { fetchTracksCsv } from '../api.js';
import { parseTracksCsv } from '../utils/parseTracksCsv.js';
import TrackChart from './TrackChart.jsx';
import VerdictPanel from './VerdictPanel.jsx';

export default function TracksView({ resultUrl, pinLine }) {
  const [rows, setRows] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    let cancelled = false;
    setRows(null);
    setError(null);
    fetchTracksCsv(resultUrl)
      .then((text) => !cancelled && setRows(parseTracksCsv(text)))
      .catch((e) => !cancelled && setError(e.message));
    return () => { cancelled = true; };
  }, [resultUrl]);

  if (error) return <Alert severity="error">{error}</Alert>;
  if (!rows) return <CircularProgress />;
  return (
    <Stack spacing={2}>
      <VerdictPanel rows={rows} />
      <TrackChart rows={rows} pinLine={pinLine} />
    </Stack>
  );
}