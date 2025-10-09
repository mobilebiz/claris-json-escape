import request from 'supertest';
import app from './index.js';

describe('POST /execute', () => {
  test('should handle JSON object with "No results were found" and return empty text', async () => {
    const response = await request(app)
      .post('/execute')
      .send({
        resultParameter: {
          companies: [{
            company_id: 'No results were found.',
            company_name: ''
          }],
          phone_no: '070XXXXXXXX',
          seq_no: 3,
          status: 'OK'
        }
      })
      .expect(200);

    expect(response.body).toEqual({
      companies: [{
        company_id: 'No results were found.',
        company_name: ''
      }],
      phone_no: '070XXXXXXXX',
      seq_no: 3,
      status: 'OK',
      text: '',
      textCount: 0
    });
  });

  test('should generate text with multiple companies', async () => {
    const response = await request(app)
      .post('/execute')
      .send({
        resultParameter: {
          companies: [
            { company_id: '001', company_name: '会社A' },
            { company_id: '002', company_name: '会社B' },
            { company_id: '003', company_name: '会社C' }
          ],
          phone_no: '070XXXXXXXX',
          seq_no: 3,
          status: 'OK'
        }
      })
      .expect(200);

    expect(response.body.text).toEqual('該当するブースは以下のとおりです。\n1. 会社A\n2. 会社B\n3. 会社C\nhttps://fmtest.work/fmi/webd/CC25_Information?homeurl=https://www.claris.com/ja&script=ShowGuide&param=3');
  });

  test('should return 400 when resultParameter is missing', async () => {
    const response = await request(app)
      .post('/execute')
      .send({})
      .expect(400);

    expect(response.body).toEqual({
      error: 'resultParameter is required'
    });
  });
});

describe('GET /_/health', () => {
  test('should return 200', async () => {
    await request(app)
      .get('/_/health')
      .expect(200);
  });
});