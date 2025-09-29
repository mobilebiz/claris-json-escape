import express, { application } from 'express';

const app = express();
const port = process.env.VCR_PORT;

app.use(express.json());

app.get('/_/health', async (req, res) => {
  res.sendStatus(200);
});

app.post('/execute', async (req, res) => {
  const obj = req.body.resultParameter;

  if (!obj) {
    return res.status(400).send({ error: 'resultParameter is required' });
  }

  console.dir(obj, { depth: null });

  // Generate text from companies array
  let text = '';
  if (obj.companies && Array.isArray(obj.companies)) {
    // Check if any company has "No results were found." as company_id
    const hasNoResults = obj.companies.some(company => company.company_id === 'No results were found.');

    if (!hasNoResults) {
      text = '該当するブースは以下のとおりです。';
      obj.companies.forEach((company, index) => {
        text += `\n${index + 1}. ${company.company_name}`;
      });
    }
  }

  // Add text parameter to the parsed JSON
  obj.text = text;

  res.send(obj);
});

if (process.env.NODE_ENV !== 'test') {
  app.listen(port, () => {
    console.log(`Server is running on port ${port}`);
  });
}

export default app;
