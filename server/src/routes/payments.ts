import { Router } from 'express'
import Razorpay from 'razorpay'

const router = Router()

router.post('/create-order', async (req, res) => {
  const { amount, currency = 'INR', receipt = 'rcptid_11' } = req.body
  const key_id = process.env.RAZORPAY_KEY_ID
  const key_secret = process.env.RAZORPAY_KEY_SECRET
  if (!key_id || !key_secret) {
    // return mock order for development including key_id=null
    return res.json({ id: 'order_mock_123', amount, currency, receipt, key_id: null })
  }

  const razorpay = new Razorpay({ key_id, key_secret })
  try {
    const order = await razorpay.orders.create({ amount: amount * 100, currency, receipt })
    // include key_id so client can open checkout
    // order is an object returned by Razorpay
    res.json({ ...order, key_id })
  } catch (err) {
    res.status(500).json({ error: 'failed to create order', details: err })
  }
})

export default router
