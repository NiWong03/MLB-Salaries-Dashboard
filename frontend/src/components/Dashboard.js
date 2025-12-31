import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Box, Container, Paper, Typography, Grid, CircularProgress, Alert, Button, Table, TableBody, TableCell, TableContainer, TableHead, TableRow } from '@mui/material';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { styles, chartStyles } from './Dashboard.styles';

const API_URL = 'http://localhost:5001/api/salary-data';

const Dashboard = () => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchData = async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await axios.get(API_URL);
      setData(response.data);
    } catch (err) {
      setError('Failed to fetch data check Flask');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const formatCurrency = (value) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(value);
  };

  const prepareDistributionData = () => {
    if (!data || !data.top_125_salaries) return [];
    
    const ranges = [
      { name: '$0-5M', min: 0, max: 5000000, count: 0 },
      { name: '$5-10M', min: 5000000, max: 10000000, count: 0 },
      { name: '$10-15M', min: 10000000, max: 15000000, count: 0 },
      { name: '$15-20M', min: 15000000, max: 20000000, count: 0 },
      { name: '$20-25M', min: 20000000, max: 25000000, count: 0 },
      { name: '$25M+', min: 25000000, max: Infinity, count: 0 },
    ];

    data.top_125_salaries.forEach(salary => {
      const range = ranges.find(r => salary >= r.min && salary < r.max);
      if (range) range.count++;
    });

    return ranges;
  };

  const prepareTop10Data = () => {
    if (!data || !data.top_125_players) return [];
    return data.top_125_players.slice(0, 10).map(player => ({
      name: player.name.length > 12 ? player.name.substring(0, 12) + '...' : player.name,
      salary: player.salary / 1000000, // Convert to millions
    }));
  };

  const prepareAllPlayersHistogram = () => {
    if (!data || !data.all_players) return [];
    
    // Define salary ranges (buckets) for the histogram
    const ranges = [
      { name: '$0-2M', min: 0, max: 2000000, count: 0 },
      { name: '$2-5M', min: 2000000, max: 5000000, count: 0 },
      { name: '$5-10M', min: 5000000, max: 10000000, count: 0 },
      { name: '$10-15M', min: 10000000, max: 15000000, count: 0 },
      { name: '$15+', min: 15000000, max: Infinity, count: 0 },
    ];

    // Count players in each salary range
    data.all_players.forEach(player => {
      const range = ranges.find(r => player.salary >= r.min && player.salary < r.max);
      if (range) range.count++;
    });

    return ranges;
  };

  if (loading) {
    return (
      <Box sx={styles.loadingContainer}>
        <CircularProgress size={60} />
      </Box>
    );
  }

  if (error) {
    return (
      <Container maxWidth="lg" sx={styles.errorContainer}>
        <Alert severity="error" sx={styles.errorAlert}>
          {error}
        </Alert>
        <Button variant="contained" onClick={fetchData}>
          Retry
        </Button>
      </Container>
    );
  }

  return (
    <Box sx={styles.mainContainer}>
      <Paper sx={styles.headerPaper}>
        <Container maxWidth="lg">
          <Box sx={styles.headerBox}>
            <Typography variant="h5" component="div">
              MLB Salary Dashboard
            </Typography>
            <Button variant="outlined" size="small" onClick={fetchData}>
              Refresh
            </Button>
          </Box>
        </Container>
      </Paper>

      <Container maxWidth="lg" sx={styles.contentContainer}>
        {/* Qualifying Offer Card */}
        <Paper sx={styles.qualifyingOfferCard}>
          <Typography variant="h3" gutterBottom>
            {formatCurrency(data.qualifying_offer)}
          </Typography>
          <Typography variant="subtitle1">
            {data.year} Qualifying Offer Amount
          </Typography>
        </Paper>

        {/* Statistics Cards */}
        <Grid container spacing={3} sx={styles.statsGrid}>
          <Grid item xs={12} sm={6} md={3}>
            <Paper sx={styles.statCard}>
              <Typography color="text.secondary" variant="body2" gutterBottom>
                Total Players
              </Typography>
              <Typography variant="h4" color="primary.main">
                {data.total_players}
              </Typography>
            </Paper>
          </Grid>

          <Grid item xs={12} sm={6} md={3}>
            <Paper sx={styles.statCard}>
              <Typography color="text.secondary" variant="body2" gutterBottom>
                Max Salary
              </Typography>
              <Typography variant="h6">
                {formatCurrency(data.max_salary)}
              </Typography>
            </Paper>
          </Grid>

          <Grid item xs={12} sm={6} md={3}>
            <Paper sx={styles.statCard}>
              <Typography color="text.secondary" variant="body2" gutterBottom>
                Mean Salary
              </Typography>
              <Typography variant="h6">
                {formatCurrency(data.mean_salary)}
              </Typography>
            </Paper>
          </Grid>

          <Grid item xs={12} sm={6} md={3}>
            <Paper sx={styles.statCard}>
              <Typography color="text.secondary" variant="body2" gutterBottom>
                Min Salary
              </Typography>
              <Typography variant="h6">
                {formatCurrency(data.min_salary)}
              </Typography>
            </Paper>
          </Grid>
        </Grid>

      
        {/* Charts */}
        <Grid container spacing={3} sx={styles.chartGrid}>
              {/* Player Salary Distribution */}
            <Grid item xs={12} md={6}>
                <Paper sx={styles.chartPaper}>
                <Typography variant="h6" gutterBottom>
                    All Players Salary Distribution
                </Typography>
                <Typography variant="body2" color="text.secondary" sx={styles.chartDescription}>
                    Frequency distribution of all {data.total_players} players' salaries
                </Typography>
                <ResponsiveContainer width="100%" height={350}>
                    <BarChart data={prepareAllPlayersHistogram()}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis 
                        dataKey="name" 
                        angle={-45} 
                        textAnchor="end" 
                        height={80}
                        style={chartStyles.xAxis}
                    />
                    <YAxis 
                        label={{ value: 'Number of Players', angle: -90, position: 'insideLeft' }}
                        style={chartStyles.yAxis}
                    />
                    <Tooltip 
                        contentStyle={chartStyles.tooltip}
                        formatter={(value) => [`${value} players`, 'Frequency']}
                    />
                    <Bar 
                        dataKey="count" 
                        fill="#1976d2" 
                        name="Players"
                        radius={[8, 8, 0, 0]}
                    />
                    </BarChart>
                </ResponsiveContainer>
                </Paper>
            </Grid>


          {/* Top 10 Players */}
          <Grid item xs={12} md={6}>
            <Paper sx={styles.chartPaperNoMargin}>
              <Typography variant="h6" gutterBottom>
                Top 10 Highest Salaries
              </Typography>
              <Typography variant="body2" color="text.secondary" sx={styles.chartDescriptionLarge}>
                Highest paid players (in millions)
              </Typography>
              <Box sx={styles.top10Container}>
                {prepareTop10Data().map((player, idx) => {
                  const maxSalary = Math.max(...prepareTop10Data().map(p => p.salary));
                  const widthPercent = (player.salary / maxSalary) * 100;
                  return (
                    <Box key={idx} sx={styles.top10Row}>
                      <Typography variant="body2" sx={styles.top10Name}>
                        {player.name}
                      </Typography>
                      <Box sx={styles.top10BarContainer}>
                        <Box
                          sx={{
                            ...styles.top10Bar,
                            width: `${widthPercent}%`,
                          }}
                        />
                        <Typography variant="caption">
                          ${player.salary.toFixed(1)}M
                        </Typography>
                      </Box>
                    </Box>
                  );
                })}
              </Box>
            </Paper>
          </Grid>
        </Grid>

        {/* Top 125 Players Table */}
        <Paper sx={styles.tablePaper}>
          <Box sx={styles.tableHeader}>
            <Typography variant="h6" gutterBottom>
              Top 125 Players
            </Typography>
            <Typography variant="body2" color="text.secondary">
              Players used in qualifying offer calculation
            </Typography>
          </Box>
          <TableContainer sx={styles.tableContainer}>
            <Table stickyHeader>
              <TableHead>
                <TableRow>
                  <TableCell sx={styles.tableHeaderCell}>
                    Rank
                  </TableCell>
                  <TableCell sx={styles.tableHeaderCell}>
                    Player Name
                  </TableCell>
                  <TableCell sx={styles.tableHeaderCell}>
                    Team
                  </TableCell>
                  <TableCell align="right" sx={styles.tableHeaderCell}>
                    Salary
                  </TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {data.top_125_players.slice(0, 125).map((player, index) => (
                  <TableRow
                    key={index}
                    hover
                    sx={styles.tableRow}
                  >
                    <TableCell>{index + 1}</TableCell>
                    <TableCell>{player.name}</TableCell>
                    <TableCell>{player.team}</TableCell>
                    <TableCell align="right">
                      {formatCurrency(player.salary)}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>
        </Paper>
      </Container>

      <Box component="footer" sx={styles.footer}>
        <Container maxWidth="lg">
          <Typography variant="body2" color="text.secondary" align="center">
            Data refreshes on each page load. Click the refresh button to get updated values.
          </Typography>
        </Container>
      </Box>
    </Box>
  );
};

export default Dashboard;

