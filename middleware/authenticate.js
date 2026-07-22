import jwt from 'jsonwebtoken';
const SECRET_KEY = process.env.SECRET_KEY || 'STREAMWAVE';
const authenticate = (req, res, next) => {
    const header = req.headers['authorization'];
    if (!header) return res.status(404).json({'message':'Auhorization header missing'});
    const token = header.split(' ')[1];
    if (!token) return res.status(404).json({ 'message': 'Token required' });
    jwt.verify(token, SECRET_KEY, (error, decoded) => {
        if (error) {
            return res.status(403).json({ 'message': error });
        }
        req.user = decoded;
        next();
    });
}

export default authenticate