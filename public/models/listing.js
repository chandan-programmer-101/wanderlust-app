const mongoose = require("mongoose");
const Schema = mongoose.Schema;

const listingSchema = new Schema({
    title: {
        type: String,
        require: true,
    },
    description: String,
    image: {
        type: String,
        set: (v) => v ==="" 
        ? "https://www.google.com/search?q=bulding+image&sca_esv=ddf2b049530e68b9&rlz=1C1ONGR_enIN1130IN1130&udm=2&biw=1360&bih=636&sxsrf=ANbL-n5eyqmPZ4XaJDp2Zz862nAvaZbfLw%3A1775463459625&ei=I2zTaZDeJarlseMPw8TygAg&ved=0ahUKEwjQ-8nm5NiTAxWqcmwGHUOiHIAQ4dUDCBI&uact=5&oq=bulding+image&gs_lp=Egtnd3Mtd2l6LWltZyINYnVsZGluZyBpbWFnZTIMEAAYgAQYsQMYChgLMgkQABiABBgKGAsyCRAAGIAEGAoYCzIJEAAYgAQYChgLMgkQABiABBgKGAsyCRAAGIAEGAoYCzIJEAAYgAQYChgLMgkQABiABBgKGAsyCRAAGIAEGAoYCzIJEAAYgAQYChgLSJFAULoDWNQ9cAJ4AJABBJgBsgKgAbAdqgEIMC4xMC43LjG4AQPIAQD4AQGYAhCgArQXqAIKwgINEAAYgAQYsQMYQxiKBcICBRAAGIAEwgIGEAAYBxgewgIHECMYJxjJAsICChAjGCcYyQIY6gLCAggQABiABBixA8ICChAAGIAEGEMYigXCAgsQABiABBixAxiDAZgDCYgGAZIHBzIuNy42LjGgB5p_sgcHMC43LjYuMbgHoRfCBwYyLTEzLjPIB2SACAA&sclient=gws-wiz-img#sv=CAMSVhoyKhBlLThsNjJEaWNsVjFnMUxNMg44bDYyRGljbFYxZzFMTToObG0weENLUklHOEFaN00gBCocCgZtb3NhaWMSEGUtOGw2MkRpY2xWMWcxTE0YADABGAcg95X1ug1KCBABGAEgASgB" 
        : v,
    },
    price: Number,
    location: String,
    country: String,
});

const Listing = mongoose.model("Listing", listingSchema);
module.exports = Listing;
