/* ===================================================================
   lightbox.js: dialog-based image lightbox for data-lightbox links
   =================================================================== */

(function () {
  var links = Array.prototype.slice.call(document.querySelectorAll("a[data-lightbox]"));
  if (!links.length) {
    return;
  }

  var groups = new Map();

  links.forEach(function (link) {
    var gallery = link.closest("[data-gallery]");
    var key = gallery || link;
    var group = groups.get(key);

    if (!group) {
      group = [];
      groups.set(key, group);
    }

    group.push(link);
  });

  var dialog = document.createElement("dialog");
  dialog.className = "lightbox";
  dialog.innerHTML =
    '<button class="lightbox__btn lightbox__close" type="button" aria-label="Close">×</button>' +
    '<button class="lightbox__btn lightbox__prev" type="button" aria-label="Previous image">‹</button>' +
    '<button class="lightbox__btn lightbox__next" type="button" aria-label="Next image">›</button>' +
    '<figure class="lightbox__figure">' +
      '<img class="lightbox__img" alt="">' +
      '<figcaption class="lightbox__caption"></figcaption>' +
    "</figure>";

  document.body.appendChild(dialog);

  var img = dialog.querySelector(".lightbox__img");
  var caption = dialog.querySelector(".lightbox__caption");
  var closeBtn = dialog.querySelector(".lightbox__close");
  var prevBtn = dialog.querySelector(".lightbox__prev");
  var nextBtn = dialog.querySelector(".lightbox__next");

  var activeGroup = null;
  var activeIndex = 0;
  var lastTrigger = null;

  function getMeta(link) {
    var thumbnail = link.querySelector("img");
    var figure = link.closest("figure");
    var figureCaption = figure ? figure.querySelector("figcaption") : null;

    return {
      src: link.getAttribute("href"),
      alt: thumbnail ? thumbnail.getAttribute("alt") || "" : "",
      caption: figureCaption ? figureCaption.textContent.trim() : ""
    };
  }

  function render() {
    if (!activeGroup || !activeGroup.length) {
      return;
    }

    var link = activeGroup[activeIndex];
    var meta = getMeta(link);

    img.src = meta.src;
    img.alt = meta.alt;
    caption.textContent = meta.caption;

    var hasMany = activeGroup.length > 1;
    prevBtn.hidden = !hasMany;
    nextBtn.hidden = !hasMany;
  }

  function openAt(group, index, trigger) {
    activeGroup = group;
    activeIndex = index;
    lastTrigger = trigger;

    render();
    dialog.showModal();
    document.body.classList.add("lightbox-open");
  }

  function closeLightbox() {
    if (dialog.open) {
      dialog.close();
    }
  }

  function step(delta) {
    if (!activeGroup || activeGroup.length < 2) {
      return;
    }

    activeIndex = (activeIndex + delta + activeGroup.length) % activeGroup.length;
    render();
  }

  links.forEach(function (link) {
    var gallery = link.closest("[data-gallery]");
    var key = gallery || link;
    var group = groups.get(key);

    link.addEventListener("click", function (event) {
      event.preventDefault();
      openAt(group, group.indexOf(link), link);
    });
  });

  closeBtn.addEventListener("click", closeLightbox);
  prevBtn.addEventListener("click", function () { step(-1); });
  nextBtn.addEventListener("click", function () { step(1); });

  dialog.addEventListener("click", function (event) {
    if (event.target === dialog) {
      closeLightbox();
    }
  });

  dialog.addEventListener("keydown", function (event) {
    if (event.key === "ArrowLeft") {
      step(-1);
    } else if (event.key === "ArrowRight") {
      step(1);
    }
  });

  dialog.addEventListener("close", function () {
    img.removeAttribute("src");
    caption.textContent = "";
    document.body.classList.remove("lightbox-open");

    if (lastTrigger) {
      lastTrigger.focus();
    }
  });
})();
