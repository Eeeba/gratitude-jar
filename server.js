import express from "express";

const tips = [
    {
        name: "Family",
        category: "Love",
        description: "Remember to be grateful for family."
    },
    {
        name: "Friends",
        category: "Love",
        description: "Remember to be grateful for friends."
    },
    {
        name: "Food",
        category: "Needs",
        description: "Remember to be grateful for food."
    },
    {
        name: "Shelter",
        category: "Needs",
        description: "Remember to be grateful for shelter."
    },
    {
        name: "Music",
        category: "Passion",
        description: "Remember to be grateful for music."
    }
];

const notes = [
    {
        id: 1,
        date: "01/22/2026",
        note_color: "blue",
        font_color: "white",
        content: "I am grateful for my cat, Clara."
    },
    {
        id: 2,
        date: "05/10/2026",
        note_color: "red",
        font_color: "white",
        content: "I am grateful for my family."
    },
    {
        id: 3,
        date: "06/08/2026",
        note_color: "white",
        font_color: "black",
        content: "I am grateful for my life."
    },
    {
        id: 4,
        date: "10/14/2026",
        note_color: "pink",
        font_color: "yellow",
        content: "I am grateful for my best friend, Jaydin."
    }
];

const app = express();
const PORT = 3000;

app.set("view engine", "ejs");

function escapeHTML(value) {
    return String(value)
        .replaceAll("&", "&amp;")
        .replaceAll("<", "&lt;")
        .replaceAll(">", "&gt;")
        .replaceAll('"', "&quot;")
        .replaceAll("'", "&#39;");
}

function projectLogger(req, res, next) {
    console.log(
        `[My Project] ${req.method} ${req.path}`
    );

    next();
}

app.use(projectLogger);

app.use(express.urlencoded({ extended: false }));

app.use((req, res, next) => {
    console.log(`[GRATITUDE JAR]${req.method} ${req.path}`);
    next();
});


app.use(express.static("public"));

app.get("/", (req, res) => {
    res.send(`

        <link rel="stylesheet" href="/css/styles.css">
        <h1>Welcome to the Gratitude Jar.</h1>
        <img src="/images/gratitude_note.jpg" alt="Gratitude Note" width="300" height="300">
        <p>Are you in need of finding positive ways of thinking? Well then,
        just start using the Gratitude Jar! Write as many notes at any time, 
        and collect them throughout the year to <strong>enrich your gratitude<strong>.</p>
        `);
});

app.get("/about", (req, res) => {
    res.render("about", {
        pageTitle: "Gratitude Jar",
        tips : tips
    });
});

app.get("/notes", (req, res) => {
    res.send(`
        <link rel="stylesheet" href="/css/styles.css">
        <h1>Write Your Notes</h1>
        <p>
        <strong>Start writing your gratitude notes now!</strong> You may write as many as you want.
        </p>
        `);
});

app.get("/retrieve", (req, res) => {
    res.send(`
        <link rel="stylesheet" href="/css/styles.css">
        <h1>Retrieve Your Notes</h1>
        <p>
        <strong>Would you like to read a gratitude note you wrote?</strong> Pull a random note here.
        </p>
        `);
});

app.get("/api/notes", (req, res) => {
    res.json(notes);
});

app.get("/write", (req, res) => {
    res.render("write", {
        pageTitle: "Gratitude Note",
        description: "Start here to write a note of gratitude. What makes you feel grateful today?"
});
});

app.post("/write", (req, res) => {
    const name = req.body.name;
    const date = req.body.date;
    const note = req.body.note;

    if (
        typeof name !== "string" ||
        typeof date !== "string" ||
        typeof note !== "string" ||
        !name.trim() ||
        !date.trim() ||
        !note.trim()
    ) {
        return res.status(400).send(
            "Please complete all required fields."
        );
    }

    console.log("Gratitude note sent!");
    console.log("Date:", date);

    res.send(`
        <h1>Gratitude note is saved.</h1>

        <p>Thank you, ${escapeHTML(name)}!</p>

        <p>
            Your gratitude note has been sent.
        </p>

        <a href="/write">Create another gratitude note.</a>
    `);
});

app.use((req, res) => {
    res.status(404).render("404", {
        pageTitle: "Page Not Found"
    });
});

app.use((err, req, res, next) => {
    console.error("[Error]", err);

    if (res.headersSent) {
        return next(err);
    }

    res.status(500).render("500", {
        pageTitle: "Something Went Wrong"
    });
});

app.listen(PORT, () => {
    console.log(`Gratitude Jar server running at http://localhost:${PORT}`);
});