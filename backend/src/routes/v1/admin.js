const router = require('express').Router();
const { authRequired, requireRole } = require('../../middleware/auth');
const ctrl = require('../../controllers/adminController');

router.use(authRequired, requireRole('admin'));
router.get('/users', ctrl.listUsers);
router.delete('/users/:id', ctrl.deleteUser);

module.exports = router;
