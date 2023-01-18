const express = require('express');
const app = express();
const cors = require('cors');
require('./dbConnect')();
const { jsPDF } = require("jspdf"); // will automatically load the node version

const stripe = require('stripe')('sk_test_51MJMyZEod1kaz3ppO5jS4meDB2oAw0SCYDSVNbRUWkWUF3ceyLa5iJBM1JKoI60uBN617EwWprInH7T5Sv80g1Nt00Kxn4qMT4');

const endpointSecret = 'whsec_76623d8a14285a94f594450e9f131d6273710a89c22f69a7b4562464d16fe262'

const domain = 'http://localhost:3000';

// Use body-parser to retrieve the raw body as a buffer
const bodyParser = require('body-parser');

var corsOptions = {
    origin: ['http://localhost:3000', 'http://localhost:3001', 'https://checkout.stripe.com'],
    optionsSuccessStatus: 200, // For legacy browser support
    methods: "GET, POST"
}

app.use(express.static('.'));

app.use(cors(corsOptions));

app.use(
  express.json({
    // We need the raw body to verify webhook signatures.
    // Let's compute it only when hitting the Stripe webhook endpoint.
    verify: function (req, res, buf) {
      if (req.originalUrl.startsWith('/webhook')) {
        req.rawBody = buf.toString();
      }
    },
  })
);

function createPDF(data) {
  const formData = data.formData;
  let PDFs = [];

  console.log(data.letters)

  for (var letter of data.letters){
    const doc = new jsPDF();
    doc.text(formData.userName, 10, 10);
    doc.text(formData.userAddress, 10, 20);
    doc.text(formData.companyName, 190, 40, {
      align: 'right'
    });
    doc.text(formData.companyAddress, 190, 50, {
      align: 'right'
    });
    let text = doc.splitTextToSize(letter.text, 190);
    doc.text(text, 10, 70)
    PDFs.push(doc);
  }

  return PDFs;
}

app.post('/create-checkout-session', async (req, res) => {
  
  const session = await stripe.checkout.sessions.create({
    line_items: [
      {
        price_data: {
          currency: 'usd',
          product_data: {
            name: 'Cover Letters',
          },
          unit_amount: 99,
        },
        quantity: 3,
      },
    ],
    mode: 'payment',
    success_url: 'http://localhost:3000/success?id={CHECKOUT_SESSION_ID}',
    cancel_url: 'http://localhost:3000/cancel',
  });
  insertInfosToDB(req.body, session.id);
  res.json({url: session.url})
});

app.post('/send-letters', async (req, res) => {
  const sessionID = req.body
  const letters =  await searchLettersByID(sessionID);
  const PDFLetters =  createPDF(letters);

  console.log(PDFLetters);
  
  res.json({pdf: PDFLetters})
});


app.listen(3001, () => {
  console.log(`Node server listening at http://localhost:3001`);
});