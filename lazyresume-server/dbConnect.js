const { MongoClient } = require("mongodb");

module.exports = function() {
    // Replace the uri string with your connection string.
    const uri = "mongodb+srv://admin:AyoPfodN8Pofg3MU@cluster0.1so0ium.mongodb.net/LazyCL?retryWrites=true&w=majority";

    const client = new MongoClient(uri);

    this.insertInfosToDB = async function insert(data){
        letters = {
            formData: data.formData,
            letterText1: data.letters[0].text,
            letterText2: data.letters[1].text,
            letterText3: data.letters[2].text,
        }
        const result = await client.db("LazyCL").collection("coverletters").insertOne(letters);
        console.log(`New listing created with the following id: ${result.insertedId}`);
    }
}