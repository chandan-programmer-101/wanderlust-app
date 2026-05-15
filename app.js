if (process.env.NODE_ENV != "production") {
    require('dotenv').config();
};

const express = require("express");// Import Express framework
const app = express(); // Create an Express app instance
const mongoose = require("mongoose");  // Import Mongoose for MongoDB
const path = require("path");        // Node.js module to handle file paths
const methodOverride = require("method-override"); // Allow PUT/DELETE from forms
const ejsMate = require("ejs-mate");// Layout support for EJS templates
const ExpressError = require("./utils/ExpressError.js"); // Custom error handling class
const session = require("express-session");//for creating sessions
const flash = require("connect-flash");//for flash messages
const passport = require("passport");//Basic configuration for passport
const LocalStrategy = require("passport-local");//part of above
const User = require("./models/user.js"); //User model(i.e User collection)

//Routers
const listingsRouter = require("./routes/listing.js"); // Listings routes (CRUD)
const reviewsRouter = require("./routes/review.js");  // Reviews routes (nested under listings)
const userRouter = require("./routes/user.js");

app.set("view engine", "ejs"); // Set EJS as template engine
app.set("views", path.join(__dirname, "views"));  // Set views directory
app.use(express.urlencoded({ extended: true })); // Parse URL-encoded form data
app.use(methodOverride("_method"));  // Override HTTP method (for PUT/DELETE)
app.engine("ejs", ejsMate);  // Use ejs-mate for layouts/partials
app.use(express.static(path.join(__dirname, "/public"))); // Serve static files (CSS, JS, images)

const dbUrl = process.env.MONGO_URL;

main()
    .then(() => console.log("Connected to DB"))
    .catch(err => console.log(err));

async function main() {
    await mongoose.connect(dbUrl);
};

const sessionOptins = {
    secret: process.env.SECRET,
    resave: false,
    saveUninitialized: true,
    cookie: {
        expires: Date.now() + 1000 * 60 * 60 * 24 * 3,
        maxAge: 1000 * 60 * 60 * 24 * 3,
        httpOnly: true, //to prevent from 'Cross Site Scripting (XSS)'
    },
};

// Root
app.get("/", (req, res) => {
    res.redirect("/listings");
});

app.use(session(sessionOptins));
app.use(flash());

//For Passport
app.use(passport.initialize());
app.use(passport.session());
//passport related methods --> "pbkdf2" is the hashing algorithm which we have using in passport-local-mongoose 
passport.use(new LocalStrategy(User.authenticate()));
passport.serializeUser(User.serializeUser());//After login a user will be serialized 
passport.deserializeUser(User.deserializeUser()); //After closing it will deserialize and session will end


app.use((req, res, next) => {
    res.locals.success = req.flash("success");
    res.locals.error = req.flash("error");
    res.locals.currUser = req.user;
    next();
});

const validateListing = (req, res, next) => {
    let { error } = listingSchema.validate(req.body);
    if (error) {
        let msg = error.details.map(el => el.message).join(",");
        throw new ExpressError(400, msg);
    } else {
        next();
    }
};

//Routers
app.use("/listings", listingsRouter);
app.use("/listings/:id/reviews", reviewsRouter);
app.use("/", userRouter);

//404 handler
app.all(/.*/, (req, res, next) => {
    next(new ExpressError(404, "Page Not Found..!"));
});

// Error handler
app.use((err, req, res, next) => {
    let { statusCode = 500, message = "Something went wrong!" } = err;
    res.status(statusCode).render("error.ejs", { message });
});

app.listen(8080, () => {
    console.log("server is lesting to port http://localhost:8080/listings");
});
