const express = require('express');
const cors = require('cors');
require('./dbConnect')();
import { insertLetters } from './functions/src/index.ts';

const app = express();

const stripe = require('stripe')('sk_test_51MJMyZEod1kaz3ppO5jS4meDB2oAw0SCYDSVNbRUWkWUF3ceyLa5iJBM1JKoI60uBN617EwWprInH7T5Sv80g1Nt00Kxn4qMT4');

// Use body-parser to retrieve the raw body as a buffer
const bodyParser = require('body-parser');

var corsOptions = {
    origin: ['http://localhost:3000', 'http://localhost:3001', 'https://checkout.stripe.com'],
    optionsSuccessStatus: 200, // For legacy browser support
    methods: "GET, POST"
}

app.use(express.json());

app.use(cors(corsOptions));

app.post('/create-checkout-session', async (req, res) => { 
  const session = await stripe.checkout.sessions.create({
    line_items: [
      {
        price_data: {
          currency: 'usd',
          product_data: {
            name: 'Cover Letters',
          },
          unit_amount: 199,
        },
        quantity: 1,
      },
    ],
    mode: 'payment',
    success_url: 'http://localhost:3000/success?id={CHECKOUT_SESSION_ID}',
    cancel_url: 'http://localhost:3000/cancel',
  });
  insertLetters(req.body);
  res.json({url: session.url})
});

app.post('/send-letters', bodyParser.json(), async function(req, res) {
  await db.collection(lettersCollection).doc(req.body.token).get()
    .then(letters => {
      if(!letters.exists) throw new Error('Cover letters not found');
      res.status(200).json({pdf: letters})
    })
    .catch(error => res.status(500).send(error));
  res.json({pdf: letters})
});


app.listen(3001, () => {
  console.log(`Node server listening at http://localhost:3001`);
});