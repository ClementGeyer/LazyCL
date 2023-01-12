const { MongoClient } = require("mongodb");

module.exports = function() {
    // Replace the uri string with your connection string.
    const uri = "mongodb+srv://admin:AyoPfodN8Pofg3MU@cluster0.1so0ium.mongodb.net/LazyCL?retryWrites=true&w=majority";

    const client = new MongoClient(uri);

    this.insert = async function insertCoverLetters(){
        letters = {
            pdf: "pdf",
        }
        const result = await client.db("LazyCL").collection("coverletters").insertOne(letters);
        console.log(`New listing created with the following id: ${result.insertedId}`);
    }
}