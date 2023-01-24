import * as admin from "firebase-admin";
import * as functions from "firebase-functions";
import * as express from "express";
import {Response} from "express";

const app = express();
/* eslint-disable */

type EntryType = {
    id: string,
    formData: object,
    letters: Array<string>,
};

type Request = {
    body: EntryType,
    params: { entryId: string },
};

admin.initializeApp({
  credential: admin.credential.cert({
    privateKey: functions.config().private.key.replace(/\\n/g, "\n"),
    projectId: functions.config().project.id,
    clientEmail: functions.config().client.email,
  }),
  databaseURL: "https://[your_project_id].firebaseio.com",
});

const db = admin.firestore();

const insertLetters = async (req: Request, res: Response) => {
    const {id, formData, letters} = req.body;
    try {
        const entry = db.collection("CoverLetters").doc(id);
        const entryObject = {
            id: id,
            formData,
            letters,
        };

        await entry.set(entryObject);
    } catch (error) {
        res.status(500).json("nope");
    }
};

exports.stripe = functions.https.onCall(async (data, context) => {
    const stripe = require("stripe")(functions.config().stripe.secret_key);
    const session = await stripe.checkout.sessions.create({
        line_items: [
            {
            price_data: {
                currency: "usd",
                product_data: {
                name: "Cover Letters",
                },
                unit_amount: 199,
            },
            quantity: 1,
            },
        ],
        mode: "payment",
        success_url: "https://lazycl.web.app/success?id={CHECKOUT_SESSION_ID}",
        cancel_url: "https://lazycl.web.app/cancel",
    });
    return session.url;
});

app.post("/create-checkout-session", insertLetters);

exports.app = functions.https.onRequest(app);
