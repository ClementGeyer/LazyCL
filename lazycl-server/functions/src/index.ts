import * as admin from "firebase-admin";
import * as functions from "firebase-functions";
import * as express from "express";

// eslint-disable-next-line  @typescript-eslint/no-var-requires
require("dotenv").config({path: "../.env"});

const app = express();

admin.initializeApp({
  credential: admin.credential.cert({
    privateKey: functions.config().private.key.replace(/\\n/g, "\n"),
    projectId: functions.config().project.id,
    clientEmail: functions.config().client.email,
  }),
  databaseURL: process.env.DOMAIN_NAME + ".firebaseio.com",
});

const db = admin.firestore();

exports.createCheckoutSession = functions.https.onCall(async (data) => {
    // eslint-disable-next-line  @typescript-eslint/no-var-requires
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
        success_url: process.env.DOMAIN_NAME + "/success?id={CHECKOUT_SESSION_ID}",
        cancel_url: process.env.DOMAIN_NAME + "/cancel",
    });
    const parsedData = JSON.parse(data.body);
    const entry = db.collection("CoverLetters").doc(session.id);
    const entryObject = {
        id: session.id,
        formData: parsedData.formData,
        letters: parsedData.letters,
    };
    entry.set(entryObject);
    return session.url;
});

exports.getLettersText = functions.https.onCall(async (data) => {
    const id = JSON.parse(data.body).id;
    const docRef = db.collection("CoverLetters").doc(id);
    let lettersRaw;
    await docRef.get().then((doc) => {
        if (doc.exists) {
            lettersRaw = doc.data();
        }
    });
    return lettersRaw;
});

exports.getOpenAIGenerationKey = functions.https.onCall(async () => {
    return process.env.OPENAI_API_KEY;
});

exports.app = functions.https.onRequest(app);
