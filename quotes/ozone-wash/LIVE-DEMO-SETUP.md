# Ozone Wash live demo: setup

Demo page: https://aireplo.si/demo/ozonewash

The demo works without any setup: bookings, the admin inbox, leads, templates and broadcasts all run in the browser with sample data.

Once connected, the demo sends **real WhatsApp messages from your Aireplo demo number**:
- every booking on the demo website sends the **booking confirmation** to the number typed in the form;
- the admin buttons **Crew on the way** and **Certificate ready** send those messages to the same customer;
- the **⚡ Live test** tab sends any template by hand.

All of these go through the same booking events that Ozone Wash's app will use (see `WEBHOOK-DOCS.md`). Do the 3 steps below once.

---

## Step 1: Meta, the sending number

1. Go to developers.facebook.com → your Aireplo app → **WhatsApp → API Setup**.
2. In **From**, pick your **Aireplo demo number** and copy its **Phone number ID**.
   - **A real number** you added and registered can send to any WhatsApp number. Its display name must be approved by Meta.
   - **Meta's free test number** can only send to up to 5 numbers you add under **To**. Add the client's number there before the meeting: they get a code on WhatsApp, and you type it in.
3. Get an access token:
   - **Temporary token** (API Setup page): lasts 24 hours. Fine for one meeting.
   - **Permanent token** (better): Business Settings → System users → Generate token, with `whatsapp_business_messaging` and `whatsapp_business_management` permissions.
4. Optional: copy the **WhatsApp Business Account ID**. The Live test tab then shows whether each template is approved.

## Step 2: create the 4 templates

Go to WhatsApp Manager → **Message templates → Create template**. Use exactly these names and the language **English** (`en`). Every `{{n}}` needs a sample value when you submit.

### 1. `booking_confirmation` · Utility

```
Hi {{1}}, your Ozone Wash booking is confirmed ✅

Service: {{2}}
Size: {{3}}
Date and slot: {{4}}
Area: {{5}}
Booking ID: {{6}}

Our crew will message you here before they arrive.
```

- Button: quick reply `Reschedule`.
- Samples: Priya · Underground sump cleaning · Up to 10,000 L · Sat 3 Jan, 10 AM – 12 PM · Kondapur · OW-24817.

### 2. `crew_on_the_way` · Utility

```
Hi {{1}}, our Ozone Wash crew is on the way for booking {{2}} and will reach you by {{3}}. Please keep the tank area accessible.
```

- Button: quick reply `Call crew`.
- Samples: Priya · OW-24817 · 10:30 AM.

### 3. `certificate_ready` · Utility

```
Your cleaning for booking {{1}} is complete 💧 Water was tested before and after. Your QR-signed hygiene certificate with before and after photos is ready.
```

- Button: quick reply `View certificate`.
- Sample: OW-24817.

### 4. `next_clean_reminder` · Marketing

- Header (text): `Time for your next tank clean`
- Body:

```
Hi {{1}}, it has been 3 months since your last tank clean. Book this week and get a free anti-algae treatment.
```

- Buttons: quick reply `Book now`, plus Meta's **marketing opt-out** button (`Stop promotions`).
- Sample: Priya.
- The anti-algae offer is only an example. Change it to a real Ozone Wash offer before using it with customers.

**Approval:** utility templates are usually approved within minutes, marketing templates can take longer.

**About the brand name:** these templates say "Ozone Wash" but are sent from your Aireplo number. Meta usually accepts this. If a template is rejected for mentioning another business, remove "Ozone Wash" from the text (e.g. "your booking is confirmed ✅") and resubmit. The demo still works, because only the variables are sent from the page.

**Backup:** Meta's `hello_world` template is pre-approved on every account. The Live test tab has a button for it.

## Step 3: Cloudflare settings

Go to Cloudflare → Workers & Pages → **aireplo** → Settings → **Variables and secrets** → Production. Add these as **Secrets**:

| Name | Value |
|---|---|
| `WHATSAPP_TOKEN` | the access token from step 1 |
| `WHATSAPP_PHONE_NUMBER_ID` | the Phone number ID from step 1 |
| `DEMO_PIN` | any PIN you choose, e.g. 4 to 6 digits |
| `WHATSAPP_WABA_ID` | optional: the WhatsApp Business Account ID |
| `BOOKING_WEBHOOK_KEY` | optional for the demo: a long random key (30+ characters) for `/api/booking-webhook`, to test the app integration with curl. Each client later gets their own key |

Then **Deployments → latest → Retry deployment**, so the new settings are used.

Never paste these values into a chat.

---

## Running the demo with the client

**Before the meeting (once per browser):**
1. Open https://aireplo.si/demo/ozonewash → **⚡ Live test**.
2. Enter your PIN → **Connect**. A green "Connected" message appears. The browser remembers it, so you only do this once.

**In the meeting:**
1. **🌐 Booking website** tab: the "Live WhatsApp" box is already ticked. Fill in the client's name and **their WhatsApp number** → **Confirm booking**.
2. Within seconds the client's phone gets the **booking confirmation**. A "🔔 New booking" alert pops up in the dashboard.
3. Press **See it in the admin dashboard**. The inbox shows the booking, the auto-reply, the template and "📲 Real WhatsApp sent".
4. Press **Crew on the way**. The client gets the crew message, with an arrival time 30 minutes from now.
5. Press **Certificate ready**. The client gets the certificate message, and the booking moves to Completed.
6. Optional: in **⚡ Live test**, send the **marketing** reminder.

Say clearly that in their real setup the same messages are triggered by **their own app** (through the webhook) and come from **the Ozone Wash number**.

## If something fails

The send log shows the reason in plain words. The usual ones:

- **"Not on the allowed list"**: add the number under **To** in API Setup (test number only).
- **"Template does not exist or is not approved"**: wait for approval, check the name and language, or use `hello_world`.
- **"Token expired"**: make a new token, update `WHATSAPP_TOKEN`, and redeploy.
- **Marketing message held back**: Meta limits how many marketing messages one person receives. Try another number, or show the utility flow.
