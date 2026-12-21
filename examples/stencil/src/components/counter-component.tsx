import { Component, h, State } from '@stencil/core';

@Component({
  tag: 'counter-component',
  shadow: true,
})
export class CounterComponent {
  @State() private count = 0;

  render() {
    return (
      <section>
        <p aria-live="polite">Count: <output>{this.count}</output></p>
        <button type="button" onClick={() => (this.count += 1)}>
          Increment
        </button>
      </section>
    );
  }
}
