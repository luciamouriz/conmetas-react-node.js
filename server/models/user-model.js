const mongoose = require('mongoose')
const bcrypt = require('bcryptjs');
const userSchema = mongoose.Schema({
    user: {
        type: String,
        required: true
    },
    email: {
        type: String,
        required: true
    },
    name: {
        type: String,
        required: true
    },
    surname: {
        type: String,
        required: true
    },
    password: {
        type: String,
        required: true
    },
    ref_img: {
        type: String
    },
    ref_panel:{
        type: String
    },
    ref_rrss:{
        type: String
    }

});
// Antes de guardar el usuario en la base de datos, genera un hash de la contraseña
userSchema.pre('save', function (next) {
    const user = this;
  
    if (!user.isModified('password')) {
      return next();
    }
  
    bcrypt.genSalt(10, (err, salt) => {
      if (err) {
        return next(err);
      }
  
      bcrypt.hash(user.password, salt, (err, hash) => {
        if (err) {
          return next(err);
        }
  
        user.password = hash;
        next();
      });
    });
  });
  
  // Método para comparar la contraseña proporcionada con el hash almacenado en la base de datos
  userSchema.methods.comparePassword = function (password, callback) {
    bcrypt.compare(password, this.password, (err, isMatch) => {
      if (err) {
        return callback(err);
      }
      callback(null, isMatch);
    });
  };
  
module.exports = mongoose.model('users', userSchema) //users es la coleccion de nuestro mongodb de la base de datos conmetas