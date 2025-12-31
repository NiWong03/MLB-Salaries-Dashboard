// Dashboard component styles
export const styles = {
  // Loading/Error states
  loadingContainer: {
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    minHeight: '100vh',
  },

  errorContainer: {
    mt: 4,
  },

  errorAlert: {
    mb: 2,
  },

  // Main layout
  mainContainer: {
    display: 'flex',
    flexDirection: 'column',
    minHeight: '100vh',
    bgcolor: 'grey.50',
  },

  // Header
  headerPaper: {
    p: 2,
    borderRadius: 0,
    borderBottom: 1,
    borderColor: 'divider',
  },

  headerBox: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
  },

  // Content
  contentContainer: {
    mt: 4,
    mb: 4,
    flex: 1,
  },

  // Qualifying Offer Card
  qualifyingOfferCard: {
    p: 3,
    mb: 3,
    bgcolor: 'primary.main',
    color: 'primary.contrastText',
  },

  // Statistics Cards
  statsGrid: {
    mb: 4,
  },

  statCard: {
    p: 2,
    textAlign: 'center',
  },

  // Charts
  chartGrid: {
    mb: 4,
  },

  chartPaper: {
    p: 3,
    mb: 3,
  },

  chartDescription: {
    mb: 2,
  },

  chartPaperNoMargin: {
    p: 3,
  },

  chartDescriptionLarge: {
    mb: 3,
  },

  // Top 10 Players Chart
  top10Container: {
    display: 'flex',
    flexDirection: 'column',
    gap: 1.5,
  },

  top10Row: {
    display: 'flex',
    alignItems: 'center',
    gap: 2,
  },

  top10Name: {
    minWidth: 100,
    fontSize: '0.85rem',
  },

  top10BarContainer: {
    flex: 1,
    display: 'flex',
    alignItems: 'center',
    gap: 1,
  },

  top10Bar: {
    height: 24,
    bgcolor: 'secondary.main',
    borderRadius: '0 4px 4px 0',
    transition: 'all 0.3s',
    '&:hover': { bgcolor: 'secondary.dark' },
  },

  // Table
  tablePaper: {
    width: '100%',
    overflow: 'hidden',
  },

  tableHeader: {
    p: 3,
    borderBottom: 1,
    borderColor: 'divider',
  },

  tableContainer: {
    maxHeight: 500,
  },

  tableHeaderCell: {
    bgcolor: 'grey.50',
    fontWeight: 600,
  },

  tableRow: {
    '&:last-child td, &:last-child th': { border: 0 },
  },

  // Footer
  footer: {
    py: 3,
    px: 2,
    mt: 'auto',
    bgcolor: 'background.paper',
    borderTop: 1,
    borderColor: 'divider',
  },
};

// Chart-specific styles (inline styles that can't use sx prop)
export const chartStyles = {
  xAxis: {
    fontSize: '0.75rem',
  },

  yAxis: {
    fontSize: '0.75rem',
  },

  tooltip: {
    backgroundColor: '#fff',
    border: '1px solid #ccc',
  },
};

