import React from "react";
import Layout from "../components/Layout/Layout";

import {Paper, Typography } from "@mui/material";
import Grid from "@mui/material/Grid";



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

    boxShadow: "3px 6px 6px 6px orange",
    overflow: "hidden",
    margin: "10px",
  };


  return (
    <Layout>

      <Paper elevation={3} style={{ backgroundImage: 'url("https://images.pexels.com/photos/9998331/pexels-photo-9998331.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1")', backgroundSize: 'cover', backgroundPosition: 'center', height: '400px' }}>

      </Paper>

      <Paper style={backgroundStyle}>
        <div>
          <Typography variant="h4" style={{ color: 'hsl(26,93%,50%)', padding: '20px', textAlign: 'center' }}>
            About Temple
          </Typography>
        </div>

        <div style={{ marginTop: '20px' }}>
          <Grid container spacing={2}>
            <Grid item xs={12} sm={4}>
              <img src="https://images.pexels.com/photos/15386327/pexels-photo-15386327/free-photo-of-colours-india-gold-golden.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1"
                alt="Your Image"
                style={{ width: '80%', imageSize: 'cover', maxHeight: '300px', marginLeft: '50px' }}
              />
            </Grid>
            <Grid item xs={12} sm={8}>

              <p>
                Every time we visit a temple and have God's darshan, we feel reinvigorated, and a sense of calm descends on the storm of our thoughts.
                <br />

                <div style={{ marginTop: '20px' }}>
                  When we gather together with our family and friends to perform a pooja, or offer aarti, flowers, bhog to God, or unite our voices in singing kirtans or bhajans expressing our love and devotion to Him, we feel elated and uplifted.
                </div>
                <div style={{ marginTop: '20px' }}>It is an incredible blessing to be able to visit a place of prayer and receive God’s blessings, particularly on special occasions such as birthdays, anniversaries, starting a new job, or opening a new business, and several such joyous occurrences in life. However, our hectic schedules and modern life style, especially in the US, do not permit us to partake in poojas on the days we desire.

                </div>
                <br />

              </p>

            </Grid>


          </Grid>
        </div>
        <div>
          <Typography variant="h4" style={{ color: 'hsl(26,93%,50%)', padding: '20px', textAlign: 'center' }}>
            Temple Location
          </Typography>
        </div>
        <div className="App">
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d15647.380251676417!2d77.68600905541989!3d11.346025199999998!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3ba96fc326aa6ce5%3A0x159906cc622b573!2sKarpaga%20Vinayagar%20Temple!5e0!3m2!1sen!2sin!4v1699000222623!5m2!1sen!2sin"
            width="1200"
            height="450"
            style={{ border: "0", marginLeft: "70px" }}
            allowfullscreen=""
            loading="lazy"
          ></iframe>
        </div>
        <br />





      </Paper>


    </Layout>
  );

};
export default Vinayaga;