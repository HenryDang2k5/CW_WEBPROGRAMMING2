module.exports = function(app) {
  const userCtrl = require('../controllers/userController');
  app.route('/register').post(userCtrl.register);
  app.route('/login').post(userCtrl.login);
};
