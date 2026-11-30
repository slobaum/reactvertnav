import './App.css'
import { add } from '../lib';
import { Backdrop } from '../lib/ui/Backdrop/Backdrop';
import { useState } from 'react';

export function App() {
  const [backdropOpen, setBackdropOpen] = useState<boolean>(false);

  const output = add(1, 2, 3, 18, 34, 96);

  return (
    <>
      Hello, world! {output}
      <button type="button" onClick={() => setBackdropOpen(true)}>
        Open Backdrop
      </button>
      <Backdrop open={backdropOpen}>
        <button type="button" onClick={() => setBackdropOpen(false)}>
          Close Backdrop
        </button>
      </Backdrop>
    </>
  )
};
