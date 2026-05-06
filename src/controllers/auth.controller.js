const authService = require('../services/auth.service');
const { authSchema } = require('../helpers/validation.helper');

exports.register = async (req, res) => {
    try {
        const { error } = authSchema.validate(req.body);
        if (error) {
            return res.render('register', { error: error.details[0].message });
        }
        
        const { username, email, password } = req.body;

        await authService.registerUser({ username, email, password });

        
        res.redirect('/login');
    } catch (error) {
        res.render('register', { error: error.message });
    }
};

exports.login = async (req, res) => {
    try {
        const { username, password } = req.body;
        const result = await authService.loginUser(username, password);

        res.cookie('token', result.token, { httpOnly: true, maxAge: 24 * 60 * 60 * 1000 }); // 1 day
        res.redirect('/dashboard');
    } catch (error) {
        res.render('login', { error: error.message });
    }
};

exports.logout = (req, res) => {
    res.clearCookie('token');
    res.redirect('/login');
};