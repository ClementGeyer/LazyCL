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
    origin: 'http://localhost:3000',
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

insert()

app.post('/create-pdf', async (req, res) => {
  const data = req.body;
  const formData = data.formData;
  let PDFs = [];

  for (var letter of data.letters){
    // let test = await pdfMaster.generatePdf("./pdfTemplate.hbs", letter, data.formData, options)
    const doc = new jsPDF();
    doc.set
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
    doc.save("a4.pdf"); // will save the file in the current working directory
    PDFs.push(doc);
  }

  PDFs.forEach(buffer => {
    const pdf = buffer.toString()
    // console.log(pdf);
  });

  res.contentType("application/pdf");
  res.status(200).send(PDFs);
});

app.post('/create-checkout-session', async (req, res) => {
  insert();
  const session = await stripe.checkout.sessions.create({
    line_items: [
      {
        price_data: {
          currency: 'usd',
          product_data: {
            name: 'T-shirt',
          },
          unit_amount: 2000,
        },
        quantity: 1,
      },
    ],
    mode: 'payment',
    success_url: 'http://localhost:3000/success',
    cancel_url: 'http://localhost:3000/cancel',
  });

  res.redirect(303, session.url);
});

const createOrder = (session) => {
  // TODO: fill me in
  console.log("Creating order", session);
}

const emailCustomerAboutFailedPayment = (session) => {
  // TODO: fill me in
  console.log("Emailing customer", session);
}

app.post('/webhook', bodyParser.raw({type: 'application/json'}), (request, response) => {
  const payload = request.body;
  const sig = request.headers['stripe-signature'];

  let event;

  try {
    event = stripe.webhooks.constructEvent(payload, sig, endpointSecret);
  } catch (err) {
    console.log(err.message)
    return response.status(400).send(`Webhook Error: ${err.message}`);
  }

  console.log(event)

  switch (event.type) {
    case 'checkout.session.completed': {
      const session = event.data.object;
      // Save an order in your database, marked as 'awaiting payment'
      createOrder(session);

      // Check if the order is paid (for example, from a card payment)
      //
      // A delayed notification payment will have an `unpaid` status, as
      // you're still waiting for funds to be transferred from the customer's
      // account.
      if (session.payment_status === 'paid') {
        fulfillOrder(session);
      }

      break;
    }

    case 'checkout.session.async_payment_succeeded': {
      const session = event.data.object;

      // Fulfill the purchase...
      fulfillOrder(session);

      break;
    }

    case 'checkout.session.async_payment_failed': {
      const session = event.data.object;

      // Send an email to the customer asking them to retry their order
      emailCustomerAboutFailedPayment(session);

      break;
    }
  }

  response.status(200).end();
});

app.listen(3001, () => {
  console.log(`Node server listening at http://localhost:3001`);
});