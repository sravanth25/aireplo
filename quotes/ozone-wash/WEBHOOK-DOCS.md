# Ozone Wash × Aireplo: booking webhook

When your app creates a booking, dispatches a crew or completes a clean, call this webhook from your **backend**. The customer then gets the matching WhatsApp message automatically, from Ozone Wash's WhatsApp Business number.

## Endpoint

```
POST https://aireplo.si/api/booking-webhook
Authorization: Bearer <YOUR_WEBHOOK_KEY>
Content-Type: application/json
```

- We send you the webhook key separately.
- Keep it on your server. **Never put it in the mobile app or website code**, where anyone could read it.
- A quick check that the endpoint is up: `GET https://aireplo.si/api/booking-webhook`.

## Events

### 1. `booking.created` → booking confirmation

Send it when a booking is confirmed in your app.

```json
{
  "event": "booking.created",
  "customer": { "name": "Priya Reddy", "phone": "9876543210" },
  "booking": {
    "id": "OW-24817",
    "service": "Underground sump cleaning",
    "size": "Up to 10,000 L",
    "slot": "Sat 3 Jan, 10 AM – 12 PM",
    "area": "Kondapur"
  }
}
```

- Required: `customer.name`, `customer.phone`, `booking.id`, `booking.service`, `booking.slot`.
- Optional: `size`, `area`.

The customer receives:

> Hi Priya, your Ozone Wash booking is confirmed ✅
> Service: Underground sump cleaning · Size: Up to 10,000 L · Date and slot: Sat 3 Jan, 10 AM – 12 PM · Area: Kondapur · Booking ID: OW-24817
> Our crew will message you here before they arrive.

### 2. `crew.dispatched` → crew on the way

Send it when the crew leaves for the job.

```json
{
  "event": "crew.dispatched",
  "customer": { "name": "Priya Reddy", "phone": "9876543210" },
  "booking": { "id": "OW-24817", "eta": "10:30 AM" }
}
```

Required: `customer.name`, `customer.phone`, `booking.id`, `booking.eta`.

### 3. `clean.completed` → certificate ready

Send it when the clean is finished and the certificate is ready.

```json
{
  "event": "clean.completed",
  "customer": { "name": "Priya Reddy", "phone": "9876543210" },
  "booking": { "id": "OW-24817" }
}
```

Required: `customer.phone`, `booking.id`.

## Phone numbers

These formats are accepted: `9876543210`, `+91 98765 43210` and `919876543210`. A 10-digit number is treated as Indian (+91).

## Responses

| Status | Meaning |
|---|---|
| `200` | Sent: `{ "ok": true, "id": "wamid…", "to": "+919876543210", "event": "booking.created", "template": "booking_confirmation" }` |
| `400` | Something is missing or wrong in your request. `error` says what, e.g. `"Missing: booking.eta."` |
| `401` | The key is missing or wrong. |
| `424` | WhatsApp (Meta) did not accept the message. `error` explains why, e.g. the template is not approved yet. |
| `503` | The webhook is not set up on our side yet. |

Retries:
- **Safe to retry:** errors with status `5xx`, or a timeout. Wait a few seconds before retrying.
- **Don't retry:** `400` or `401`. Fix the request first.

## Example (curl)

```bash
curl -X POST https://aireplo.si/api/booking-webhook \
  -H "Authorization: Bearer $AIREPLO_WEBHOOK_KEY" \
  -H "Content-Type: application/json" \
  -d '{"event":"booking.created","customer":{"name":"Priya Reddy","phone":"9876543210"},"booking":{"id":"OW-24817","service":"Underground sump cleaning","size":"Up to 10,000 L","slot":"Sat 3 Jan, 10 AM – 12 PM","area":"Kondapur"}}'
```

## Example (Node.js)

```js
await fetch('https://aireplo.si/api/booking-webhook', {
  method: 'POST',
  headers: { Authorization: `Bearer ${process.env.AIREPLO_WEBHOOK_KEY}`, 'Content-Type': 'application/json' },
  body: JSON.stringify({ event: 'crew.dispatched', customer: { name, phone }, booking: { id: bookingId, eta: '10:30 AM' } }),
})
```

## Good to know

- **Consent:** customers who book through your app can receive these service updates. For **offers and reminders** (marketing), they must have agreed to receive them. Add an opt-in checkbox in your app.
- **Message wording:** the text comes from templates approved by Meta. Changing the wording means re-approval, which usually takes minutes for utility templates.
- **Testing:** we test every event with you before go-live, using your developer's phone number.
