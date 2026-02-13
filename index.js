import express from "express";
import mongoose from "mongoose";
import Contact from "./models/contacts.model.js";

const app = express();

/* =========================
   DATABASE CONNECTION
========================= */
mongoose
  .connect("mongodb://127.0.0.1:27017/contacts-crud")
  .then(() => console.log("✅ Database Connected"))
  .catch((err) => console.log("❌ DB Error:", err));

/* =========================
   MIDDLEWARE
========================= */
app.use(express.urlencoded({ extended: true }));
app.set("view engine", "ejs");
app.use(express.static("public"));

/* =========================
   ROUTES
========================= */

/* HOME – SHOW ALL CONTACTS */
app.get("/", async (req, res) => {
  try {
    const contacts = await Contact.find();
    res.render("home", { contacts });
  } catch (err) {
    res.status(500).send("Error loading contacts");
  }
});

/* ADD CONTACT – FORM */
app.get("/add-contact", (req, res) => {
  res.render("add-contact");
});

/* ADD CONTACT – SAVE */
app.post("/add-contact", async (req, res) => {
  try {
    await Contact.create(req.body);
    res.redirect("/");
  } catch (err) {
    res.status(500).send("Error adding contact");
  }
});

/* SHOW SINGLE CONTACT */
app.get("/show-contact/:id", async (req, res) => {
  try {
    const contact = await Contact.findById(req.params.id);
    res.render("show-contact", { contact });
  } catch (err) {
    res.status(500).send("Contact not found");
  }
});

/* UPDATE CONTACT – FORM */
app.get("/update-contact/:id", async (req, res) => {
  try {
    const contact = await Contact.findById(req.params.id);
    res.render("update-contact", { contact });
  } catch (err) {
    res.status(500).send("Error loading update form");
  }
});

/* UPDATE CONTACT – SAVE */
app.post("/update-contact/:id", async (req, res) => {
  try {
    await Contact.findByIdAndUpdate(req.params.id, req.body);
    res.redirect("/");
  } catch (err) {
    res.status(500).send("Error updating contact");
  }
});

/* DELETE CONTACT */
app.get("/delete-contact/:id", async (req, res) => {
  try {
    await Contact.findByIdAndDelete(req.params.id);
    res.redirect("/");
  } catch (err) {
    res.status(500).send("Error deleting contact");
  }
});

//    SERVER
app.listen(3000, () => {
  console.log("🚀 Server running at http://localhost:3000");
});
