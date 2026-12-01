import React  from "react";
import Layout from "../components/Layout/Layout";

import { Card,IconButton,CardContent,Paper,Typography } from "@mui/material";
import Grid from "@mui/material/Grid";

import Button from '@mui/material/Button';
import VolunteerActivismIcon from '@mui/icons-material/VolunteerActivism';


const Vinayaga = () => {
  const backgroundStyle = {
    backgroundImage: 'white', // Replace with your image URL
    backgroundSize: 'cover',
    backgroundPosition: 'center',
    minHeight: '300px', // Adjust the height as needed
  };

  const cardStyle = {
    borderRadius: "10px",
    width: "90%",

    boxShadow:"3px 6px 6px 6px orange",
    overflow: "hidden",
    margin: "10px",
  };


 
return(
    <Layout>

     <Paper elevation={3} style={{ backgroundImage: 'url("https://images.pexels.com/photos/9998331/pexels-photo-9998331.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1")', backgroundSize: 'cover', backgroundPosition: 'center', height: '400px' }}>
    
    </Paper>
    
<Paper style={backgroundStyle}>

  
    <div style={{ marginTop: '20px'}}>
    <Typography variant="h4" style={{ color: 'hsl(26,93%,50%)', padding: '20px', textAlign:'center' }}>
        Donation
      </Typography>
    <Grid container spacing={2}>
      <Grid item xs={4}>
      <div style={cardStyle}>
        <Card>
          <CardContent>
            <IconButton size="large">
              <VolunteerActivismIcon color="hsl(26,93%,50%)" style={{marginLeft:'170px', fontSize: '2.5rem' }} />
            </IconButton>
            <Typography variant="h6" style={{textAlign:'center'}}>Card 1</Typography>
            <Typography variant="body2"  style={{textAlign:'center'}}> Phasellus vel felis sed justo cursus pharetra ut ut lectus. Duis efficitur odio elit fringilla dolor. Donec ut ligula sagittis posuere.</Typography>
            <div style={{ marginTop: '8px'}}>
            <Button variant="contained" href="#contained-buttons">
              Donate Now
              </Button>
                </div>
          </CardContent>
        </Card>
        </div>
      </Grid>
      <Grid item xs={4}>
        
    
        <Card>
          <CardContent>
            <IconButton size="large">
    
              <VolunteerActivismIcon color="hsl(26,93%,50%)" style={{marginLeft:'170px', fontSize: '2.5rem' }}/>
            </IconButton>
            <Typography variant="h6" style={{textAlign:'center'}}>Card 2</Typography>
            <Typography variant="body2" style={{textAlign:'center'}}> Phasellus vel felis sed justo cursus pharetra ut ut lectus. Duis efficitur odio elit fringilla dolor. Donec ut ligula sagittis posuere.</Typography>
            <div style={{ marginTop: '8px'}}>
            <Button variant="contained" href="#contained-buttons">
              Donate Now
              </Button>
                </div>
          </CardContent>
        </Card>
    
      </Grid>
      <Grid item xs={4}>
        <Card>
          <CardContent>
            <IconButton size="large">
              <VolunteerActivismIcon color="hsl(26,93%,50%)" style={{marginLeft:'170px', fontSize: '2.5rem' }} />
            </IconButton>
            <Typography variant="h6"style={{textAlign:'center'}}>Card 3</Typography>
            <Typography variant="body2" style={{textAlign:'center'}}> Phasellus vel felis sed justo cursus pharetra ut ut lectus. Duis efficitur odio elit fringilla dolor. Donec ut ligula sagittis posuere.</Typography>
            <div style={{ marginTop: '8px'}}>
            <Button variant="contained" href="#contained-buttons">
              Donate Now
              </Button>
                </div>
          </CardContent>
        </Card>
      </Grid>
    </Grid>
    </div>

  

    </Paper>
   

</Layout>
); 
  
};
export default Vinayaga;