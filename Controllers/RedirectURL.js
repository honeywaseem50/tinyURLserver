 
import { URLs } from "../Models/url.js";
import { setCache, getCache } from "../Utils/redis.js";

export const RedirectURL = async (req, res) => {
    const { shortId } = req.params;

    try {
        const cachedUrl = await getCache(shortId);
        if (cachedUrl) {
            res.redirect(cachedUrl);
            return;
        }
        const element = await URLs.findOne({ shortId: shortId });

        if (!element) {
            return res.status(404).json({
                ok: false,
                message: "URL not found"
            });
        }
        await setCache(shortId, element.longURL);
        res.redirect(element.longURL);

    }  catch (err) {
    console.log("REDIRECT ERROR:", err);

    res.status(500).json({
        ok: false,
        message: err.message
    });
}
};
