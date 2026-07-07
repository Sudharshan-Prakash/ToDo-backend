const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');

const app = express();
app.use(cors());
app.use(express.json());

mongoose.connect('mongodb://127.0.0.1:27017/todo')
  .then(() => console.log("DB connected"))
  .catch(() => console.log("DB failed"));

const Activity = mongoose.model(
  'Activity',
  { name: String },
  'activity'
);

app.get('/activities', async (req, res) => {
  try {
    const data = await Activity.find();
    res.json(data);
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch" });
  }
});

app.post('/activities', async (req, res) => {
  try {
    const newActivity = new Activity({
      name: req.body.activity
    });

    await newActivity.save();
    res.json(newActivity);
  } catch (err) {
    res.status(500).json({ error: "Failed to add" });
  }
});

app.delete('/activities/:id', async (req, res) => {
  try {
    const id = req.params.id;
    await Activity.findByIdAndDelete(id);
    res.json({ message: "Activity deleted" });
  } catch (err) {
    res.status(500).json({ error: "Delete failed" });
  }
});


app.listen(5000, () => {
  console.log('Server running on port 5000');
});
