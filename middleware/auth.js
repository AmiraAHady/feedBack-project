 
const jwt = require('jsonwebtoken');

// تنبيه: لازم الـ SECRET_KEY يكون مطابق تماماً للي موجود في ملف الـ Login
const JWT_SECRET = "SECRET_KEY"; 

module.exports = (req, res, next) => {
    try {
        // التحقق من وجود الـ Header أصلاً لتجنب الـ Error لو الـ Header فاضي
        if (!req.headers.authorization) {
            return res.status(401).json({ message: "Auth failed! No Token provided" });
        }

        // استخراج التوكن (Bearer <token>)
        const token = req.headers.authorization.split(" ")[1];
        
        // التحقق من صحة التوكن
        const decodedToken = jwt.verify(token, JWT_SECRET);
        
        // إضافة بيانات المستخدم للـ request
        // تأكدي أن decodedToken.userId هو نفس الاسم اللي استخدمناه في jwt.sign
        req.userData = decodedToken
        
        next(); 
    } catch (error) {
        return res.status(401).json({ 
            message: "Auth failed! Token is invalid",
            error: error.message 
        });
    }
};