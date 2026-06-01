(function () {
  const ca = typeof TOKEN_CA === "string" ? TOKEN_CA.trim() : "";

  function setHref(id, url) {
    const el = document.getElementById(id);
    if (el && url) el.href = url;
  }

  function setAllBuyLinks() {
    const buyUrl = LINKS.uniswapBuy(ca);
    document.querySelectorAll("[data-link='buy']").forEach((el) => {
      el.href = buyUrl;
    });
    document.querySelectorAll("[data-link='etherscan']").forEach((el) => {
      el.href = LINKS.etherscan(ca);
    });
  }

  function setupChart() {
    const wrap = document.getElementById("chart-embed");
    if (!wrap) return;

    const embedUrl = LINKS.dexscreenerEmbed(ca);
    if (!embedUrl) {
      wrap.innerHTML =
        '<div class="chart-placeholder">Set <code>TOKEN_CA</code> in <code>config.js</code> to load the DexScreener chart.</div>';
      return;
    }

    const iframe = document.createElement("iframe");
    iframe.src = embedUrl;
    iframe.title = "DexScreener chart for $TRUMPIUS on Ethereum";
    iframe.loading = "lazy";
    iframe.allow = "clipboard-write";
    wrap.innerHTML = "";
    wrap.appendChild(iframe);
  }

  function setupContract() {
    const code = document.getElementById("contract-address");
    const copyBtn = document.getElementById("copy-contract");
    if (!code) return;

    if (ca) {
      code.textContent = ca;
      if (copyBtn) copyBtn.hidden = false;
    } else {
      code.textContent = "Contract address not set";
      if (copyBtn) copyBtn.hidden = true;
    }
  }

  setHref("link-chart-external", LINKS.dexscreener(ca));
  setHref("link-join-chart", LINKS.dexscreener(ca));
  setAllBuyLinks();
  setupChart();
  setupContract();

  const menuToggle = document.getElementById("menu-toggle");
  const navLinks = document.getElementById("nav-links");
  if (menuToggle && navLinks) {
    menuToggle.addEventListener("click", () => {
      const open = navLinks.classList.toggle("is-open");
      menuToggle.setAttribute("aria-expanded", String(open));
    });
    navLinks.querySelectorAll("a").forEach((a) => {
      a.addEventListener("click", () => navLinks.classList.remove("is-open"));
    });
  }

  const copyBtn = document.getElementById("copy-contract");
  if (copyBtn) {
    copyBtn.addEventListener("click", async () => {
      if (!ca) return;
      try {
        await navigator.clipboard.writeText(ca);
        copyBtn.textContent = "Copied!";
        setTimeout(() => {
          copyBtn.textContent = "Copy CA";
        }, 2000);
      } catch {
        copyBtn.textContent = "Copy failed";
      }
    });
  }

  const heroVideo = document.querySelector(".hero-video");
  if (heroVideo) {
    heroVideo.play().catch(() => {});
  }
})();
