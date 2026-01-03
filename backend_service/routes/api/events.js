const express = require("express");
const request = require("request");
require("dotenv").config();
const router = express.Router();
const { check, validationResult } = require("express-validator");
const nodemailer = require("nodemailer");

const auth = require("../../middleware/auth");
const Profile = require("../../models/Profile");
const User = require("../../models/User");
const Events = require("../../models/Events");

// @route POST api/events
// @desc Create an event
// @access Private

router.post(
  "/",
  auth,
  [
    check("name", "Name is required").not().isEmpty(),
    check("type", "Type is required").not().isEmpty(),
    check("information", "Information is required").not().isEmpty(),
    check("longitude", "Longitude is required").not().isEmpty(),
    check("latitude", "Latitude is required").not().isEmpty(),
    check("address", "Address is required").not().isEmpty(),
    check("Details", "Details is required").not().isEmpty(),
    check("Capacity", "Capacity is required").not().isEmpty(),
    check("Age", "Age is required").not().isEmpty(),
  ],

  async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }
    const {
      name,
      type,
      information,
      longitude,
      latitude,
      address,
      Details,
      Capacity,
      Age,
      pay,
    } = req.body;

    try {
      const user = await User.findById(req.user.id).select("-password");
      console.log(req.user.id);

      if (!user) {
        return res.status(404).json({ msg: "User not found" });
      }

      const newEvent = new Events({
        name,
        organizer: req.user.id,
        type,
        information,
        longitude,
        latitude,
        address,
        Details,
        Capacity,
        Age,
        pay,
      });

      const event = await newEvent.save();
      res.json(event);
    } catch (err) {
      console.error(err.message);
      res.status(500).send("Server Error");
    }
  }
);

// get all the events of a particular user
router.get('/:id',function(req,res){
    Events.find({organizer:req.params.id}).then(function(events){
        res.send(events);
    });
    }
);




module.exports = router;
