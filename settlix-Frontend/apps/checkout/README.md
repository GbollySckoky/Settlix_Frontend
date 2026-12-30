# Settlix Checkout

Hosted customer checkout. Merchant backends create sessions; this app only consumes the short-lived guest token.

Checkout URLs use either route with these query parameters:

```text
/checkout?merchantId=<merchant-uuid>&checkoutToken=<short-lived-token>
```

Configure the backend `PAYMENT_REDIRECT_URL` to the deployed `/verify` route. Locally, use `http://localhost:3300/verify`. The app saves the pending merchant ID and checkout token in tab-scoped storage before redirecting to the gateway, so the verify callback can use that static return URL without putting the token in the backend environment.

The app calls the guest payment endpoints with `checkoutToken` in the JSON body. Set `NEXT_PUBLIC_API_BASE_URL` to override the default API base URL. Set `NEXT_PUBLIC_CHECKOUT_URL` in the merchant app to the deployed checkout route when the session API returns a token without a URL.

Run locally on port 3300:

```sh
pnpm --filter checkout dev
```
