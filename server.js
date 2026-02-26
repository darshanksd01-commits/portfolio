const express = require("express");
const fs = require("fs");
const app = express();

app.use(express.static("public"));
app.use(express.json());

app.post("/contact", (req, res) => {
    const { name, email, message } = req.body;

    const newMessage = {
        id: Date.now(),
        name,
        email,
        message
    };
    app.get("/messages", (req, res) => {
    const fs = require("fs");

    if (!fs.existsSync("messages.json")) {
        return res.json([]);
    }

    const messages = JSON.parse(fs.readFileSync("messages.json"));
    res.json(messages);
});

    let messages = [];

    if (fs.existsSync("messages.json")) {
        messages = JSON.parse(fs.readFileSync("messages.json"));
    }

    messages.push(newMessage);

    fs.writeFileSync("messages.json", JSON.stringify(messages, null, 2));

    res.json({ success: true });
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});