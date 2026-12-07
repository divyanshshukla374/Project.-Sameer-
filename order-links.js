(function () {
  var productButtons = document.querySelectorAll("button[data-name]");

  productButtons.forEach(function (button) {
    var productName = button.dataset.name.trim();
    var searchName = /^Amul\b/i.test(productName)
      ? productName
      : "Amul " + productName;
    var actions = document.createElement("div");
    actions.className = "product-order-actions";

    [
      {
        label: "Get from Blinkit",
        className: "product-order-blinkit",
        url: "https://blinkit.com/s/?q=",
      },
      {
        label: "Get from BigBasket",
        className: "product-order-bigbasket",
        url: "https://www.bigbasket.com/ps/?q=",
      },
    ].forEach(function (store) {
      var link = document.createElement("a");
      link.className = "product-order-link " + store.className;
      link.href = store.url + encodeURIComponent(searchName);
      link.target = "_blank";
      link.rel = "noopener noreferrer";
      link.textContent = store.label;
      link.setAttribute(
        "aria-label",
        "Get " + productName + " from " + store.label.replace("Get from ", ""),
      );
      actions.appendChild(link);
    });

    button.replaceWith(actions);
  });
})();
