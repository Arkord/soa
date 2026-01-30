const express = require('express');
const router = express.Router();
const axios = require('axios');

router.post('/send', async (req, res) => {
  try {
    const response = await axios.post(
      'https://graph.facebook.com/v22.0/889762190896702/messages',
      {
        messaging_product: 'whatsapp',
        to: '526181573365',
        type: 'template',
        template: {
          name: 'jaspers_market_order_confirmation_v1',
          language: { code: 'en_US' },
          components: [
            {
              type: 'body',
              parameters: [
                { type: 'text', text: 'John Doe' },
                { type: 'text', text: '123456' },
                { type: 'text', text: 'Jan 29, 2026' }
              ]
            }
          ]
        }
      },
      {
        headers: {
          'Authorization': `Bearer ${process.env.WHATSAPP_TOKEN}`,
          'Content-Type': 'application/json'
        }
      }
    );

    res.json(response.data);

  } catch (error) {
    console.error(error.response?.data || error.message);
    res.status(500).json(error.response?.data || error.message);
  }
});

module.exports = router;