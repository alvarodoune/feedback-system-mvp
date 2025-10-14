import QRCode from 'qrcode';

export const createBusiness = async (req, res) => {
  try {
    const { name } = req.body;
    const prisma = req.app.locals.prisma;
    const slug = (name || 'business').toLowerCase().replace(/\s+/g, '-') + '-' + Date.now().toString(36).slice(-6);
    const business = await prisma.business.create({ data: { name, qrSlug: slug } });
    res.json(business);
  } catch (err) {
    console.error(err);
    res.status(500).json({ msg: err.message });
  }
};

export const getStats = async (req, res) => {
  try {
    const { id } = req.params;
    const prisma = req.app.locals.prisma;
    const feedbacks = await prisma.feedback.findMany({ where: { businessId: Number(id) } });
    const total = feedbacks.length;
    const happy = feedbacks.filter(f => f.rating === 3).length;
    const neutral = feedbacks.filter(f => f.rating === 2).length;
    const sad = feedbacks.filter(f => f.rating === 1).length;
    res.json({ total, happy, neutral, sad });
  } catch (err) {
    console.error(err);
    res.status(500).json({ msg: err.message });
  }
};

export const getQR = async (req, res) => {
  try {
    const { slug } = req.params;
    const base = process.env.PUBLIC_FEEDBACK_URL || 'http://localhost:5173';
    const url = `${base}/feedback/${slug}`;
    const dataUrl = await QRCode.toDataURL(url);
    res.json({ url, qr: dataUrl });
  } catch (err) {
    console.error(err);
    res.status(500).json({ msg: err.message });
  }
};

export const getBySlug = async (req, res) => {
  try {
    const { slug } = req.params;
    const prisma = req.app.locals.prisma;
    const business = await prisma.business.findUnique({ where: { qrSlug: slug } });
    if (!business) return res.status(404).json({ msg: 'No encontrado' });
    res.json(business);
  } catch (err) {
    console.error(err);
    res.status(500).json({ msg: err.message });
  }
};
