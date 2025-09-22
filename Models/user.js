const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },
    email: {
        type: String,
        required: true,
        unique: true
    },
    password: {
        type: String,
        required: true
    },
    status:{
        type:String,
        default:'UnBlock'
    },
},{
    timestamps:true,
    timeseries:true
})

const Users = mongoose.model('Users', userSchema);

module.exports = Users;