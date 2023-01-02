const http = require('http');

const hostname = '127.0.0.1';
const port = 3001;

const
	express = require('express'),
	bodyParser = require('body-parser');

const app = require('express')();

const stripe = require('stripe')('sk_test_51MJMyZEod1kaz3ppO5jS4meDB2oAw0SCYDSVNbRUWkWUF3ceyLa5iJBM1JKoI60uBN617EwWprInH7T5Sv80g1Nt00Kxn4qMT4');

app.use(bodyParser.json());

const payment = {
	get_payment: async(req, res, next) => {
		const paymentintent = await stripe.paymentIntents.create({
            amount: 1099,
            currency: 'usd',
            payment_method_types: ['card'],
        })
        console.log(paymentintent);
	},
}

app.get('/getpayment', payment.get_payment);

app.use((err, req, res, next) => {
	if (err.status === undefined) {
		return res.status(500).send(err.message);
	} else {
		return res.status(err.status).send(err.message);
	}
});

// launch server
const server = app.listen(3001, () => {
	const host = server.address().address;
	const port = server.address().port;
	console.log('App listening at http://%s:%s', host, port);
});