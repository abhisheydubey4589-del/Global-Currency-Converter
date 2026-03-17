module.exports = async (req, res) => {
    const { amount = 1 } = req.query;
    res.status(200).json({ success: true, result: (amount * 83.15).toFixed(2), currency: "INR", rate: 83.15 });
};
