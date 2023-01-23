import * as functions from 'firebase-functions';
import * as admin from 'firebase-admin';
const express = require('express');
const cors = require('cors');

//initialize firebase inorder to access its services
admin.initializeApp(functions.config().firebase);

const app = express();
const main = express();

//add the path to receive request and set json as bodyParser to process the body 
main.use('/api/v1', app);
main.use(bodyParser.json());
main.use(bodyParser.urlencoded({ extended: false }));

//initialize the database and the collection 
const db = admin.firestore();
const lettersCollection = 'coverletters';

//define google cloud function name
export const webApi = functions.https.onRequest(main);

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
  try {
    const coverletters = {
        id: session.id,
        formData: req.body.formData,
        letters: [
          req.body.letters[0].text,
          req.body.letters[1].text,
          req.body.letters[2].text,
        ],
    }
    await db.collection(lettersCollection).add(coverletters);
    console.log(`Created a new listing: ${session.id}`);
  } catch (error) {
      res.status(400).send(`Error: cover letter listing creation`)
  }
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