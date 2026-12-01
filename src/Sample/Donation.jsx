import React from "react";
import Layout from "../components/Layout/Layout";
import {
  Paper,
  Typography,
} from "@mui/material";
import Grid from "@mui/material/Grid";

import { Link } from '@mui/material';
import { styled } from '@mui/material/styles';
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell, { tableCellClasses } from '@mui/material/TableCell';
import TableContainer from '@mui/material/TableContainer';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';

const Services = () => {
    const backgroundStyle = {
      backgroundImage: 'url("https://images.pexels.com/photos/7599590/pexels-photo-7599590.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1")', // Replace with your image URL
      backgroundSize: 'cover',
      backgroundPosition: 'center',
      minHeight: '300px', // Adjust the height as needed
    };
  
    const customStyle={
      color:"hsl(26,93%,50%)",
    };
  
    
  
    const StyledTableCell = styled(TableCell)(({ theme }) => ({
      [`&.${tableCellClasses.head}`]: {
        backgroundColor: theme.palette.common.black,
        color: theme.palette.common.white,
      },
      [`&.${tableCellClasses.body}`]: {
        fontSize: 14,
      },
    }));
    
    const StyledTableRow = styled(TableRow)(({ theme }) => ({
      '&:nth-of-type(odd)': {
        backgroundColor: theme.palette.action.hover,
      },
      // hide last border
      '&:last-child td, &:last-child th': {
        border: 0,
      },
    }));
    
    function createData(name,Location, Price) {
      return { name, Location, Price };
    }
    
    const rows = [
      createData('Archana', 'Temple', 50),
      createData('Archana Special (During Festivals)','Temple', 100),
      createData('Bhumi Pooja', 'Temple', 100),
      createData('Car Pooja', 'Temple', 100),
      createData('Ganesh Pooja', 'Temple', 50),
      createData('Naming Ceremony', 'Temple', 100),
      createData('New Business Pooja', 'Temple', 100),
    ];
    
  return (
    <Layout>
       <Paper elevation={10} style={{ backgroundImage: 'url("https://images.pexels.com/photos/16233918/pexels-photo-16233918/free-photo-of-hindu-deities-figurines-decorated-with-colorful-flowers.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1")', backgroundSize: 'cover', backgroundPosition: 'center', height: '400px' }}>
     <Typography variant="h3" style={{ color: 'white', padding: '120px', textAlign:'left' }}>
        Services
      </Typography>
    </Paper>
    
<Paper style={backgroundStyle}>
<div>
<Typography variant="h4" style={{ color: 'hsl(26,93%,50%)', padding: '20px', textAlign:'center' }}>
        Pooja Services
      </Typography>
      </div>
      
    <div style={{ marginTop: '20px'}}>
<Grid container spacing={2}>
      <Grid item xs={12} sm={4}>
        <img src="https://as2.ftcdn.net/v2/jpg/06/14/80/29/1000_F_614802907_zVdsMjj0iE2pHGC9sHXjFCG8vYLu8eDf.jpg" 
        alt="Your Image"
        style={{ width: '85%', imageSize:'cover', maxHeight: '600px', marginLeft:'50px'}}
        />
      </Grid>
      <Grid item xs={12} sm={8}>
      
        <p>
        Every time we visit a temple and have God's darshan, we feel reinvigorated, and a sense of calm descends on the storm of our thoughts.
        <br/>
        
        <div style={{ marginTop: '20px'}}>
        When we gather together with our family and friends to perform a pooja, or offer aarti, flowers, bhog to God, or unite our voices in singing kirtans or bhajans expressing our love and devotion to Him, we feel elated and uplifted.
        </div>
        <div style={{ marginTop: '20px'}}>It is an incredible blessing to be able to visit a place of prayer and receive God’s blessings, particularly on special occasions such as birthdays, anniversaries, starting a new job, or opening a new business, and several such joyous occurrences in life.
    

       </div>

       <Link href="/Services" variant="body2" style={{ textSizeAdjust:'2.5rem'}}>
        Click here for Pooja Items List
                </Link>
        <br/>
        
        </p>
    
      </Grid>
      
    </Grid>
    </div>
  
    <div>
<Typography variant="h5" style={{ color: 'hsl(26,93%,50%)', padding: '20px', hight:'100%', width:'100%' }}>
        Online Pooja Services
      </Typography>
      </div>
      <p style={{ padding: '20px', marginTop: '-20px'}}>
      Please call us at 1800-345-1500 for scheduling the Pooja’s.
      </p>

      <Grid container spacing={1}>
      <Typography variant="h5" style={{ color: 'hsl(26,93%,50%)', padding: '30px', hight:'100%', width:'100%' }}>
        Special Poojas
      </Typography>
      <Grid item style={{ padding: '60px', marginTop: '-40px'}}>
            <TableContainer component={Paper}>
      <Table sx={{ minWidth: 600, maxWidth:900 }} aria-label="customized table">
        <TableHead>
          <TableRow>
            <StyledTableCell>Pooja</StyledTableCell>
            <StyledTableCell align="right">Location</StyledTableCell>
            <StyledTableCell align="right">Price</StyledTableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {rows.map((row) => (
            <StyledTableRow key={row.name}>
              <StyledTableCell component="th" scope="row">
                {row.name}
              </StyledTableCell>
              <StyledTableCell align="right">{row.Location}</StyledTableCell>
              <StyledTableCell align="right">{row.Price}</StyledTableCell>
            </StyledTableRow>
          ))}
        </TableBody>
      </Table>
    </TableContainer>
    </Grid>
  </Grid>
  </Paper>
      
    </Layout>
  );
};

export default Services;
