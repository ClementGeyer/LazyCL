const express = require('express');

const app = require('express')();

const cors = require('cors');

const stripe = require('stripe')('sk_test_51MJMyZEod1kaz3ppO5jS4meDB2oAw0SCYDSVNbRUWkWUF3ceyLa5iJBM1JKoI60uBN617EwWprInH7T5Sv80g1Nt00Kxn4qMT4');

var corsOptions = {
    origin: 'http://localhost:3000',
    optionsSuccessStatus: 200, // For legacy browser support
    methods: "GET, PUT"
}

app.use(cors(corsOptions));

const processPayment = async (user, card) => {
    try {
      const paymentIntent = await stripe.paymentIntents.create({
        amount: 1250,
        currency: 'usd',
      });
      return paymentIntent;
    } catch (error) {
      console.error(error);
    }
};

app.get('/secret', async (req, res) => {
    const intent = await processPayment()
    res.json({client_secret: intent.client_secret});
  });

// launch server
const server = app.listen(3001);