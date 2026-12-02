import './App.css'
import { useState } from 'react';
import { Backdrop } from '../lib';

export function App() {
  const [backdropOpen, setBackdropOpen] = useState<boolean>(false);

  return (
    <>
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
