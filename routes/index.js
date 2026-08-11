var express = require('express');
var router = express.Router();
const sqlite3 = require('sqlite3').verbose();
const path = require('path');
const rateLimit = require('express-rate-limit');
const limiter = rateLimit({
    windowMs: 60 * 1000,
    max: 60,
    message: { success: false, message: 'Too many requests, slow down!' }
});

router.use(limiter);

// DATABASE
const db = new sqlite3.Database(path.join(__dirname, '..', '..', 'Data', 'Database'), (err) => {
    if (err) console.error('Could not open DB', err);
    else console.log('Database connected!');
});

// WEB PAGE
router.get('/', function(req, res, next) {
	res.render('index', { baseUrl: process.env.BASE_URL });
});



// API ROUTES

// /leaderboard - Retrives leaderboard data.
router.get("/leaderboard", (req, res) => {
    db.all(
        'SELECT id, Username, Tokens, Pfp, Bio FROM users ORDER BY Tokens DESC, Last_token_update ASC', [],
        (err, rows) => {
            if (err) { console.error(err); return res.json({ success: false }); }
            res.json(rows);
        }
    );
});

// /user/count - Returns the amount of users.
router.get("/user/count", (req, res) => {
    db.get("SELECT COUNT(*) AS count FROM users", (err, row) => {
        if (err) {
            console.error("COUNT ERROR:", err);
            return res.status(500).json({
                success: false,
                error: err.message
            });
        }

        res.json({
            count: row.count
        });
    });
});

// /user/:username - Gets information on the user.
router.get('/user/:username', (req, res) => {
    db.get(
        'SELECT id, Username, Tokens, Pfp, Bio, Created_at FROM users WHERE Username = ?',
        [req.params.username],
        (err, user) => {
            if (err) {
                console.error("USER LOOKUP ERROR:", err);
                return res.status(500).json({ success: false });
            }

            if (!user) {
                return res.status(404).json({ success: false });
            }

            res.json({ user });
        }
    );
});

// /token/price - Retrives price per token.
router.get('/token/price', async (req, res) => {
    try {
        const data = await fs.readFile(priceFilePath, 'utf8');
        const priceConfig = JSON.parse(data);

        res.json({
            priceInPence: priceConfig.priceInPence,
            displayPrice: `${priceConfig.priceInPence}p`
        });

    } catch (error) {
        console.error("Error reading price file:", error);
        res.status(500).json({ success: false, message: "Could not load price" });
    };
});

// /token/total - Gets total amount of tokens combined owned by users.
router.get('/token/total', (req, res) => {
    db.get("SELECT SUM(tokens) AS total FROM users;", (err, row) => {
        if (err) {
            console.error("TOKEN COUNT ERROR:", err);
            return res.status(500).json({ success: false });
        }

        res.json({
            totalTokens: row.total || 0
        });
    });
});


module.exports = router;
