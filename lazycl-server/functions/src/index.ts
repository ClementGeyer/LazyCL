import * as admin from "firebase-admin";
import * as functions from "firebase-functions";
import * as express from "express";

const app = express();
/* eslint-disable */

admin.initializeApp({
  credential: admin.credential.cert({
    privateKey: functions.config().private.key.replace(/\\n/g, "\n"),
    projectId: functions.config().project.id,
    clientEmail: functions.config().client.email,
  }),
  databaseURL: "https://[your_project_id].firebaseio.com",
});

const db = admin.firestore();

// const insertLetters = async(req: any, id: string) => {
//     const {formData, letters} = req.body;
//     const entry = db.collection("CoverLetters").doc(id);
//     const entryObject = {
//         id: "aaa",
//         formData,
//         letters,
//     };

//     await entry.set(entryObject);
// };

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
        success_url: "http://localhost:3000/success?id={CHECKOUT_SESSION_ID}",
        cancel_url: "https://lazycl.web.app/cancel",
    });
    const parsedData = JSON.parse(data.body)
    const entry = db.collection("CoverLetters").doc(session.id);
    const entryObject = {
        id: session.id,
        formData: parsedData.formData,
        letters: parsedData.letters,
    };
    entry.set(entryObject)
    return session.url;
});

exports.getLettersText = functions.https.onCall(async (data, context) => {
    const id = JSON.parse(data.body).id
    const docRef = db.collection("CoverLetters").doc(id);
    let lettersRaw;
    await docRef.get().then((doc) => {
        if(doc.exists){
            lettersRaw = doc.data();
        }
    })
    return lettersRaw
});

exports.app = functions.https.onRequest(app);
