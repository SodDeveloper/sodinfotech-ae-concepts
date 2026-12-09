import Script from "next/script";

/**
 * Exact Odoo im_livechat embed used on sodraqam.com and sodeduplus.com:
 * channel 1, "SOD Support", from odoo.soderp.com.
 */
export function OdooLiveChat() {
  return (
    <>
      <Script
        id="odoo-livechat-loader"
        src="https://odoo.soderp.com/im_livechat/loader/1"
        strategy="afterInteractive"
      />
      <Script
        id="odoo-livechat-embed"
        src="https://odoo.soderp.com/im_livechat/assets_embed.js"
        strategy="afterInteractive"
      />
    </>
  );
}
