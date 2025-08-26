class DetailsDisclosure extends HTMLElement {
  constructor() {
    super();
    this.mainDetailsToggle = this.querySelector('details');
    this.content = this.mainDetailsToggle.querySelector('summary').nextElementSibling;

    this.mainDetailsToggle.addEventListener('focusout', this.onFocusOut.bind(this));
    this.mainDetailsToggle.addEventListener('toggle', this.onToggle.bind(this));
  }

  onFocusOut() {
    setTimeout(() => {
      if (!this.contains(document.activeElement)) this.close();
    });
  }

  onToggle() {
    if (!this.animations) this.animations = this.content.getAnimations();

    if (this.mainDetailsToggle.hasAttribute('open')) {
      this.animations.forEach((animation) => animation.play());
    } else {
      this.animations.forEach((animation) => animation.cancel());
    }
  }

  close() {
    this.mainDetailsToggle.removeAttribute('open');
    this.mainDetailsToggle.querySelector('summary').setAttribute('aria-expanded', false);
  }
}

customElements.define('details-disclosure', DetailsDisclosure);

class HeaderMenu extends DetailsDisclosure {
  constructor() {
    super();
    this.header = document.querySelector('.header-wrapper');
    this.setupHoverEvents();
  }

  setupHoverEvents() {
    const summary = this.mainDetailsToggle.querySelector('summary');
    const content = this.content;
    let timeout;
    
    // Show menu on hover
    summary.addEventListener('mouseenter', () => {
      clearTimeout(timeout);
      this.mainDetailsToggle.setAttribute('open', '');
      summary.setAttribute('aria-expanded', 'true');
      this.onToggle();
    });

    // Hide menu when mouse leaves the entire menu area with delay
    this.mainDetailsToggle.addEventListener('mouseleave', () => {
      timeout = setTimeout(() => {
        this.mainDetailsToggle.removeAttribute('open');
        summary.setAttribute('aria-expanded', 'false');
        this.onToggle();
      }, 150); // 150ms delay to prevent immediate closing
    });

    // Keep menu open when hovering over content
    content.addEventListener('mouseenter', () => {
      clearTimeout(timeout);
      this.mainDetailsToggle.setAttribute('open', '');
      summary.setAttribute('aria-expanded', 'true');
    });

    content.addEventListener('mouseleave', () => {
      timeout = setTimeout(() => {
        this.mainDetailsToggle.removeAttribute('open');
        summary.setAttribute('aria-expanded', 'false');
      }, 150); // 150ms delay
    });
  }

  onToggle() {
    if (!this.header) return;
    this.header.preventHide = this.mainDetailsToggle.open;

    if (document.documentElement.style.getPropertyValue('--header-bottom-position-desktop') !== '') return;
    document.documentElement.style.setProperty(
      '--header-bottom-position-desktop',
      `${Math.floor(this.header.getBoundingClientRect().bottom)}px`
    );
  }
}

customElements.define('header-menu', HeaderMenu);
