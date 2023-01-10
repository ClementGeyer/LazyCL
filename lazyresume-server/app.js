const express = require('express');
const app = express();
const cors = require('cors');

const stripe = require('stripe')('sk_test_51MJMyZEod1kaz3ppO5jS4meDB2oAw0SCYDSVNbRUWkWUF3ceyLa5iJBM1JKoI60uBN617EwWprInH7T5Sv80g1Nt00Kxn4qMT4');

const secretwebhook = 'whsec_76623d8a14285a94f594450e9f131d6273710a89c22f69a7b4562464d16fe262'

const domain = 'http://localhost:3000';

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

app.post('/create-checkout-session', async (req, res) => {
  const session = await stripe.checkout.sessions.create({
    payment_method_types: [
      'card'
    ],
    line_items: [
      {
        // TODO: replace this with the `price` of the product you want to sell
        price: 'price_1MLv3iEod1kaz3ppfvP5xm0P',
        quantity: 1,
      },
    ],
    mode: 'payment',
    success_url: `${domain}?success=true`,
    cancel_url: `${domain}?canceled=true`,
  });
  console.log(session.url)
  res.redirect(303, session.url)
});

// app.get('/config', (req, res) => {
//   res.send({
//     publishableKey: process.env.STRIPE_PUBLISHABLE_KEY,
//   });
// });


// app.get('/create-payment-intent', async (req, res) => {
//   try{
//     const paymentIntent = await stripe.paymentIntents.create({
//       amount: 1999,
//       currency: 'usd',
//     });
//     res.send({
//       clientSecret: paymentIntent.client_secret
//     });
//   } catch(err) {
//     return res.status(400).send({
//       error: {
//         message: err.message,
//       },
//     });
//   }
// });

// app.post('/webhook', async (req, res) => {
//   const signature = req.headers['stripe-signature'];

//   let event;

//   try{
//     event = stripe.webhooks.constructEvent(
//       req.rawBody,
//       signature,
//       secretwebhook
//     );
//   } catch (err) {
//     console.log(`⚠️  Webhook signature verification failed.`);
//     return res.sendStatus(400);
//   }

//   let eventType = event.data.object.status;

//   if (eventType === 'succeeded') {
//     // Funds have been captured
//     // Fulfill any orders, e-mail receipts, etc
//     // To cancel the payment after capture you will need to issue a Refund (https://stripe.com/docs/api/refunds)
//     console.log('💰 Payment captured!');
//     res.status(200);
//   } else {
//     console.log('❌ Payment failed.');
//     res.status(400);
//   }
// })

// launch server
app.listen(3001, () => {
  console.log(`Node server listening at http://localhost:3001`);
});