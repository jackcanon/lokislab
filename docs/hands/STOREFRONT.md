# Prebuilt controller

The public shop is a static page at /hands/shop. No payment credentials or customer records belong in this repository. Hosted checkout handles the order. Only treat an order as paid after confirming the payment in the processor dashboard.

## Before launch

1. Approve a production sample, product photo, contents, price, support contact, returns and dispatch times.
2. Configure a single-unit one-time payment link in the Stripe account. Set shipping destinations, fees, tax settings and receipts. Limit completed orders to available stock and disable quantity changes. Verify the amount and fulfillment details against the shop.
3. In a nonproduction deployment test successful payment, cancellation, mobile checkout, receipt, fulfillment and refund. Never use a live card for test mode.
4. Set the following deployment variables, then rebuild. Treat all values as public. Do not enter a secret key.

| Variable | Value |
| --- | --- |
| HANDS_CHECKOUT_URL | Stripe Payment Link on buy.stripe.com. Use test_ links in preview and a live link only in Vercel production. |
| HANDS_USD_CENTS | Unit price in whole US cents |
| HANDS_CONTENTS | Exact included hardware |
| HANDS_SHIPPING | Eligible destinations, fee and dispatch window |
| HANDS_RETURNS | Return terms and contact |
| HANDS_SALES | open |

Verify the public page and destination before advertising. When closing sales, disable the provider link first, then unset HANDS_SALES and redeploy. The page does not synchronize provider inventory.
