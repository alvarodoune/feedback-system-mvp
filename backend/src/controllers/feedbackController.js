export const sendFeedback = async (req, res) => {
  try {
    const { rating, comment } = req.body;
    const { business_id } = req.params;
    const prisma = req.app.locals.prisma;
    const fb = await prisma.feedback.create({
      data: {
        businessId: Number(business_id),
        rating: Number(rating),
        comment: comment || null
      }
    });
    res.json({ msg: 'Gracias por tu opinión!', feedback: fb });
  } catch (err) {
    console.error(err);
    res.status(500).json({ msg: err.message });
  }
};
