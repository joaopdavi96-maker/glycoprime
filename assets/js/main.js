// Lê um cookie pelo nome
function readCookie(name) {
  name += "=";
  const parts = document.cookie.split(/;\s*/);
  for (const part of parts) {
    if (part.indexOf(name) === 0) return part.substring(name.length);
  }
  return "";
}

// Monta a URL final: base do pacote + parâmetros da URL atual (UTMs etc) + sessid
function buildCheckoutUrl(baseUrl) {
  let url;
  try {
    url = new URL(baseUrl, window.location.href);
  } catch (e) {
    return baseUrl;
  }

  new URLSearchParams(window.location.search).forEach((value, key) => {
    if (!url.searchParams.has(key)) url.searchParams.append(key, value);
  });

  const sessid = readCookie("sessid") || readCookie("sessid2");
  if (sessid) url.searchParams.set("sessid", sessid);

  return url.toString();
}

// Injeta a URL final no href de cada botão de compra antes do clique
function applyCheckoutUrls() {
  document.querySelectorAll("[data-checkout-url]").forEach((link) => {
    link.setAttribute(
      "href",
      buildCheckoutUrl(link.getAttribute("data-checkout-url")),
    );
  });
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", applyCheckoutUrls);
} else {
  applyCheckoutUrls();
}

document.querySelectorAll(".accordion .item .header").forEach((header) => {
  header.addEventListener("click", function () {
    const item = this.parentNode;
    if (item.classList.contains("active")) {
      item.classList.remove("active");
    } else {
      document
        .querySelectorAll(".accordion .item")
        .forEach((i) => i.classList.remove("active"));
      item.classList.add("active");
    }
  });
});

// Header scroll effect
window.addEventListener("scroll", function () {
  const header = document.querySelector("header");
  if (window.scrollY > 50) {
    header.classList.add("scrolled");
  } else {
    header.classList.remove("scrolled");
  }
});

document.getElementById("year").textContent = new Date().getFullYear();
