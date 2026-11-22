# Vercel deployment

1. Push the portfolio to a GitHub repository you control. Keep `.env.local` out of source control. The résumé link serves the original PDF chosen by the portfolio owner.
2. Import the repository into Vercel using the Next.js preset, Node 22 or newer, and the repository root. Use the lockfile and the default build script.
3. Create a Web3Forms access key for the inbox that should receive enquiries. Set `NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY` in Vercel Project Settings → Environment Variables → Production. This is a public form identifier and is included in the browser build by design. Keep unrelated secret keys server-side. Web3Forms uses the visitor’s email as Reply-To. [Web3Forms setup](https://docs.web3forms.com/getting-started/installation)
4. Optionally set `NEXT_PUBLIC_SITE_URL` to your exact production HTTPS origin. It configures canonical links, the sitemap, and Byte’s request origin check. Use environment-specific origins for production and previews.
5. Redeploy after saving or changing the key. Next.js includes public environment variables at build time. Open the new deployment, submit one enquiry, and verify it reaches the inbox linked to the key. The test suite intercepts submissions and sends no real email. [Vercel environment variables](https://vercel.com/docs/environment-variables/managing-environment-variables)

Locally, copy `.env.example` to `.env.local`, add your Web3Forms key, and restart Next.js. The contact form displays the direct email fallback if the key is missing.

## Contact submissions

The browser posts JSON directly to Web3Forms. The app needs no contact database, server IP safelisting, or paid server-side Web3Forms access. Web3Forms may still reject specific hosted domains. If a published site receives a 403 or a CORS error, check the form’s domain configuration and consult Web3Forms support before changing plans. The direct email link works as a fallback. [Browser JSON submission guide](https://docs.web3forms.com/how-to-guides/html-and-javascript) · [Troubleshooting](https://docs.web3forms.com/getting-started/troubleshooting)

The browser validates fields and rejects a checked, hidden `botcheck` checkbox before posting. An unchecked checkbox is omitted from JSON, matching the documented form behavior. Web3Forms also screens submissions on its side. The older honeypot feature has limited bot coverage. [Web3Forms honeypot documentation](https://docs.web3forms.com/getting-started/customizations/spam-protection/spam-protection) · [Provider spam screening](https://docs.web3forms.com/getting-started/customizations/spam-protection)

While a request is pending, the form blocks repeated submits in the current tab. It clears fields and triggers the studio celebration only after a successful HTTP response with `success: true`. Failed or uncertain responses preserve the form values. The app has no persistent duplicate tracking across browser tabs. Web3Forms processes form data and delivers it to the inbox tied to the key.

## Optional generative answers for Byte

Byte answers from the portfolio without any API keys. To enable generated replies, set both `OPENAI_API_KEY` and `BYTE_OPENAI_MODEL` on the server. The app sends the current question, brief follow-up context, and public portfolio facts to OpenAI with response storage disabled. Leave either variable blank to use built-in answers only.

Optional model calls have process-local limits of ten calls per visitor in ten minutes and 200 calls per instance per day. Hosting may run multiple instances, so these limits are not a project-wide billing cap. Provider errors return the built-in answer. [Responses API reference](https://developers.openai.com/api/reference/resources/responses/methods/create)
