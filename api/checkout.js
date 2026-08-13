export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method Not Allowed' });
  }

  const nodemailer = require('nodemailer');

  const { customer, items, total } = req.body;

  if (!customer || !items) {
    return res.status(400).json({ error: 'Missing order details' });
  }

  const transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: {
      user: process.env.EMAIL_USER,
      pass: process.env.EMAIL_PASS
    }
  });

  const orderItemsHTML = items.map(item => `
    <tr>
      <td style="padding: 10px; border-bottom: 1px solid #eee;">${item.name}</td>
      <td style="padding: 10px; border-bottom: 1px solid #eee;">${item.price} EGP</td>
    </tr>
  `).join('');

  const mailOptions = {
    from: `"Velvet Noir Orders" <${process.env.EMAIL_USER}>`,
    to: 'habiba5143m@gmail.com',
    subject: `New Order Received - Velvet Noir`,
    html: `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; color: #333;">
        <h1 style="color: #4A2E15; text-align: center;">New Order Received!</h1>
        <p>A new order has been placed on the Velvet Noir store.</p>
        
        <h3 style="color: #D2A679;">Customer Details</h3>
        <table style="width: 100%; border-collapse: collapse; margin-bottom: 20px;">
          <tr><td style="padding: 5px 0;"><strong>Name:</strong></td><td>${customer.name}</td></tr>
          <tr><td style="padding: 5px 0;"><strong>Phone:</strong></td><td>${customer.phone}</td></tr>
          <tr><td style="padding: 5px 0;"><strong>Email:</strong></td><td>${customer.email}</td></tr>
          <tr><td style="padding: 5px 0;"><strong>Address:</strong></td><td>${customer.address}</td></tr>
          <tr><td style="padding: 5px 0;"><strong>Notes:</strong></td><td>${customer.notes || 'None'}</td></tr>
        </table>

        <h3 style="color: #D2A679;">Order Summary</h3>
        <table style="width: 100%; border-collapse: collapse;">
          <thead>
            <tr style="background-color: #f9f9f9;">
              <th style="padding: 10px; text-align: left; border-bottom: 2px solid #ddd;">Item</th>
              <th style="padding: 10px; text-align: left; border-bottom: 2px solid #ddd;">Price</th>
            </tr>
          </thead>
          <tbody>
            ${orderItemsHTML}
          </tbody>
          <tfoot>
            <tr>
              <td style="padding: 10px; text-align: right; font-weight: bold;">Total:</td>
              <td style="padding: 10px; font-weight: bold; color: #4A2E15;">${total} EGP</td>
            </tr>
          </tfoot>
        </table>
      </div>
    `
  };

  try {
    await transporter.sendMail(mailOptions);
    res.status(200).json({ success: true, message: 'Order received and email sent.' });
  } catch (error) {
    console.error('Error sending email:', error);
    res.status(500).json({ success: false, error: 'Failed to send order email.' });
  }
}
