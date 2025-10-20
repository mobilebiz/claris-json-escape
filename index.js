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
  let textCount = 0;
  let hasNoResults = obj.status === 'NONE'; // ステータスがNONEの場合は、No results were found.として扱う

  if (obj.companies && Array.isArray(obj.companies) && !hasNoResults) {
    // Check if any company has "No results were found." as company_id
    hasNoResults = obj.companies.some(company => company.company_id === 'No results were found.');

    if (!hasNoResults) {
      textCount = obj.companies.length;
    }

    if (!hasNoResults) {
      text = '該当するブースは以下のとおりです。';
      obj.companies.forEach((company, index) => {
        text += `\n${index + 1}. ${company.company_name}`;
      });
    }
  }

  // Generate map link
  let mapLink = '';
  if (!hasNoResults) {
    mapLink = `\nhttps://cc25ivr.filemaker-learning.asia/fmi/webd/CC25_Information?homeurl=https://www.claris.com/ja&script=ShowGuide&param=${obj.seq_no}`;
  }

  // Add text parameter to the parsed JSON
  obj.text = text + mapLink;

  // Add textCount parameter to the parsed JSON
  obj.textCount = textCount;

  res.send(obj);
});

if (process.env.NODE_ENV !== 'test') {
  app.listen(port, () => {
    console.log(`Server is running on port ${port}`);
  });
}

export default app;
