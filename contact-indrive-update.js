/* Mutare Eats: direct contact + inDrive link patch
   Add this script just before </body> in the current index.html. */
(() => {
  const INDRIVE_URL = "https://indrive.com/en/";
  const ORDER_MESSAGE = "Directed from Mutare Eats, I would like to order.";

  // Add a clearly visible inDrive shortcut to the existing header.
  const header = document.querySelector("header");
  if (header && !document.getElementById("mutareIndriveLink")) {
    const link = document.createElement("a");
    link.id = "mutareIndriveLink";
    link.href = INDRIVE_URL;
    link.target = "_blank";
    link.rel = "noopener";
    link.textContent = "🚗 inDrive";
    link.setAttribute("aria-label", "Open inDrive to arrange transport or check courier availability");
    link.style.cssText = [
      "display:inline-flex", "align-items:center", "justify-content:center",
      "margin-left:auto", "padding:9px 12px", "border-radius:12px",
      "background:#ffc247", "color:#172235", "font-size:12px",
      "font-weight:850", "text-decoration:none", "white-space:nowrap"
    ].join(";");
    header.appendChild(link);
  }

  // The live app already renders direct wa.me links and tel: links for
  // verified numbers. This adds a clear direct-chat label and ensures
  // the agreed order text is prefilled in each WhatsApp link.
  const refreshWhatsAppLinks = () => {
    document.querySelectorAll('a[href*="wa.me/"]').forEach(a => {
      try {
        const url = new URL(a.href);
        const number = url.pathname.replace(/^\/+/, "");
        if (!number) return;
        url.searchParams.set("text", ORDER_MESSAGE);
        a.href = url.toString();
        if (/whatsapp/i.test(a.textContent) && !/chat/i.test(a.textContent)) {
          a.textContent = "💬 WHATSAPP CHAT";
        }
      } catch (_) {}
    });
  };

  refreshWhatsAppLinks();

  // Existing directory cards are dynamically rendered, so observe updates
  // and apply the WhatsApp message to newly-created links as well.
  const outletList = document.getElementById("outlets") || document.getElementById("results");
  if (outletList && "MutationObserver" in window) {
    new MutationObserver(refreshWhatsAppLinks).observe(outletList, {
      childList: true, subtree: true
    });
  }
})();
