# Ozone Wash live demo: setup

Demo page: https://aireplo.si/demo/ozonewash

The demo works without any setup: bookings, the admin inbox, leads, templates and broadcasts all run in the browser with sample data.

The **⚡ Live test** tab, and the "Live demo" checkbox on the booking form, send **real WhatsApp messages**. For those, do the 3 steps below once.

---

## Step 1: Meta, the sending number

1. Go to developers.facebook.com → your app → **WhatsApp → API Setup**.
2. Copy the **Phone number ID** of the "From" number.
   - The free **test number** is the fastest choice. It can only send to up to 5 numbers you add under **To**.
   - Add the client's number there before the meeting. They get a code on WhatsApp, and you type it in.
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

**Backup:** Meta's `hello_world` template is pre-approved on every account. The Live test tab has a button for it.

## Step 3: Cloudflare settings

Go to Cloudflare → Workers & Pages → **aireplo** → Settings → **Variables and secrets** → Production. Add these as **Secrets**:

| Name | Value |
|---|---|
| `WHATSAPP_TOKEN` | the access token from step 1 |
| `WHATSAPP_PHONE_NUMBER_ID` | the Phone number ID from step 1 |
| `DEMO_PIN` | any PIN you choose, e.g. 4 to 6 digits |
| `WHATSAPP_WABA_ID` | optional: the WhatsApp Business Account ID |

Then **Deployments → latest → Retry deployment**, so the new settings are used.

Never paste these values into a chat.

---

## Running the demo with the client

1. Open https://aireplo.si/demo/ozonewash → **⚡ Live test**.
2. Enter the client's WhatsApp number and your PIN → **Connect**. A green "Connected" message appears.
3. Go to the **🌐 Booking website** tab:
   - fill in the form with the client's name and number;
   - tick **Live demo**;
   - press **Confirm booking**.
4. The client's phone gets the real booking confirmation. Press **See it in the admin dashboard** to show the booking, the auto-reply and the template in the inbox.
5. Back in **⚡ Live test**:
   - press **Run full flow**: booking confirmed → crew on the way → certificate ready, 5 seconds apart;
   - then send the **marketing** message.

## If something fails

The send log shows the reason in plain words. The usual ones:

- **"Not on the allowed list"**: add the number under **To** in API Setup (test number only).
- **"Template does not exist or is not approved"**: wait for approval, check the name and language, or use `hello_world`.
- **"Token expired"**: make a new token, update `WHATSAPP_TOKEN`, and redeploy.
- **Marketing message held back**: Meta limits how many marketing messages one person receives. Try another number, or show the utility flow.
