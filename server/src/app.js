const express = require('express');
const cors = require('cors');

const routesRouter = require('./routes/routes.routes');
const accountRouter = require('./routes/account.routes');
const faqRouter = require('./routes/faq.routes');
const { errorHandler } = require('./middleware/errorHandler');

const app = express();

app.use(cors());
app.use(express.json());

app.get('/', (req, res) => res.json({ ok: true, servico: 'PB_API' }));

app.use('/routes', routesRouter);
app.use('/account', accountRouter);
app.use('/faq', faqRouter);

app.use((req, res) => res.status(404).json({ erro: 'Rota não encontrada.' }));
app.use(errorHandler);

module.exports = app;
