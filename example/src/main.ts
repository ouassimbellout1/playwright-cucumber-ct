class CounterDemo extends HTMLElement {
  private count = 0;

  connectedCallback() {
    this.render();
    this.querySelector('button')?.addEventListener('click', () => {
      this.count += 1;
      this.render();
    });
  }

  private render() {
    this.innerHTML = `
      <p aria-live="polite">Count: <output>${this.count}</output></p>
      <button type="button">Increment</button>
    `;
  }
}

customElements.define('counter-demo', CounterDemo);
