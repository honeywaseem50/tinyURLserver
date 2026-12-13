 
import { URLs } from "../Models/url.js";

export const RedirectURL = async (req, res) => {
    const { shortId } = req.params;

    try {
        const element = await URLs.findOne({ shortId: shortId });

        if (!element) {
            return res.status(404).json({
                ok: false,
                message: "URL not found"
            });
        }

        res.redirect(element.longUrl);

    }  catch (err) {
    console.log("REDIRECT ERROR:", err);

    res.status(500).json({
        ok: false,
        message: err.message
    });
}
};
