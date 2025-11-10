const jwt = require("jsonwebtoken");

function verificaToken(req, res, next) {
    const token = req.cookies.cookie; //sau req.cookies.jwt ?(cred)
    if (!token) {
      return res.status(401).json({ error: 'Acces neautorizat. Nu există token JWT.' });
    }
    jwt.verify(token, 'cripto', (err, decoded) => {
      if (err) {
        return res.status(401).json({ error: 'Acces neautorizat. Token JWT invalid.' });
      }
      req.user = decoded;
      next();
    });
}

function createToken(){
    const user= "ana"
    return jwt.sign(user, "cripto");
};


module.exports= { verificaToken, createToken }