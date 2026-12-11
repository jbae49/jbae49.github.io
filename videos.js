for (const preview of document.querySelectorAll(".video-preview[data-youtube]")) {
  preview.addEventListener("click", (event) => {
    if (event.metaKey || event.ctrlKey || event.altKey || event.shiftKey) return;
    event.preventDefault();

    const player = document.createElement("iframe");
    player.src = `https://www.youtube-nocookie.com/embed/${preview.dataset.youtube}?autoplay=1&playsinline=1`;
    player.title = preview.getAttribute("aria-label");
    player.allow = "autoplay; encrypted-media; picture-in-picture; web-share";
    player.allowFullscreen = true;
    player.referrerPolicy = "strict-origin-when-cross-origin";
    preview.replaceWith(player);
    player.focus();
  });
}
