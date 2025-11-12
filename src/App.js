import "./App.css";
import Card from "@mui/material/Card";
import Box from "@mui/material/Box";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import Button from "@mui/material/Button";
import Grid from "@mui/material/Grid";
import Avatar from "@mui/material/Avatar";

function App() {
  return (
    <div className="App">
      <Box
        sx={{
          height: "100vh",
          width: "100vw",
          alignItems: "center",
          justifyContent: "center",
          display: "flex",
          overflowY: "auto",
          scrollbarWidth: "none",
        }}
      >
        <Card
          sx={{
            height: "auto",
            width: "80%",
            my: 10,
            borderRadius: 5,
            boxShadow: 0,
            p: 5,
          }}
        >
          <Stack direction="column" spacing={5}>
            <Box
              sx={{
                display: "flex",
                flexDirection: "row",
                justifyContent: "space-between",
              }}
            >
              <Stack direction="row" spacing={5}>
                <Typography variant="body1" sx={{ fontWeight: "bold" }}>
                  LOGO
                </Typography>
                <Typography variant="body1">Home</Typography>
                <Typography variant="body1">Features</Typography>
                <Typography variant="body1">Contact</Typography>
              </Stack>
              <Button variant="contained" sx={{ borderRadius: 5, width: 150 }}>
                Get Started
              </Button>
            </Box>
            <Box
              sx={{
                display: "flex",
                flexDirection: "row",
                justifyContent: "space-between",
              }}
            >
              <Stack direction="column" spacing={1} alignItems="start">
                <Typography variant="h2">Build your dream website</Typography>
                <Typography variant="h6">
                  Learn how to create a website with the latest technology and
                  trends
                </Typography>
                <Button
                  variant="contained"
                  sx={{ borderRadius: 5, width: 150 }}
                >
                  Learn More
                </Button>
              </Stack>
              <img
                alt="image"
                src="Capture.PNG"
                style={{ height: "200px" }}
              ></img>
            </Box>
            <Grid container spacing={5}>
              <Grid size={4}>
                <Stack
                  direction="row"
                  spacing={5}
                  sx={{ alignItems: "center" }}
                >
                  <Avatar></Avatar>
                  <Typography variant="h6">Easy to use</Typography>
                </Stack>
                <Typography variant="body1">
                  Learn how to create a website with the latest technology and
                  trends
                </Typography>
              </Grid>
              <Grid
                size={4}
                sx={{
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "start",
                }}
              >
                <Stack
                  direction="row"
                  spacing={5}
                  sx={{ alignItems: "center" }}
                >
                  <Avatar></Avatar>
                  <Typography variant="h6">Fast Performance</Typography>
                </Stack>
                <Typography variant="body1">
                  Learn how to create a website with the latest technology and
                  trends
                </Typography>
              </Grid>
              <Grid size={4}>
                <Stack
                  direction="row"
                  spacing={5}
                  sx={{ alignItems: "center" }}
                >
                  <Avatar></Avatar>
                  <Typography variant="h6">Good design</Typography>
                </Stack>
                <Typography variant="body1">
                  Learn how to create a website with the latest technology and
                  trends
                </Typography>
              </Grid>
            </Grid>
          </Stack>
        </Card>
      </Box>
    </div>
  );
}

export default App;
