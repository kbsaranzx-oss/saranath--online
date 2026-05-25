export default function handler(req, res) {
    // CORS செட்டிங்ஸ் (நம்ம வெப்சைட் கூட கனெக்ட் ஆக)
    res.setHeader('Access-Control-Allow-Credentials', true);
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Access-Control-Allow-Methods', 'GET,OPTIONS,PATCH,DELETE,POST,PUT');
    res.setHeader('Access-Control-Allow-Headers', 'X-CSRF-Token, X-Requested-With, Accept, Accept-Version, Content-Length, Content-MD5, Content-Type, Date, X-Api-Version');

    if (req.method === 'OPTIONS') {
        res.status(200).end();
        return;
    }

    if (req.method === 'POST') {
        const { uid } = req.body;

        if (!uid || uid.trim() === "") {
            return res.status(400).json({ success: false, message: "UID empty thala!" });
        }

        // சர்வர் ரெஸ்பான்ஸ் மெசேஜ்
        return res.status(200).json({
            success: true,
            message: "UID Verified by Saranath Server!",
            status: "VIP Activated",
            expireTime: "01h 30m 00s"
        });
    }

    res.status(405).json({ message: "Method not allowed" });
}
