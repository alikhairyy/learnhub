const mongoose = require('mongoose');

// True when the string is a valid MongoDB ObjectId (avoids CastErrors on bad ids)
module.exports = (id) => mongoose.Types.ObjectId.isValid(id);
