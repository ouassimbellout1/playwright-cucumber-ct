import { useState } from 'react';

export function Button({ initial = 4 }: { initial?: number }) {
  const [count, setCount] = useState(initial);
  return <button type="button" onClick={() => setCount((value) => value + 1)}>{count}</button>;
}
