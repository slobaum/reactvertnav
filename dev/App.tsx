import './App.css'
import { add } from '../lib';

export function App() {

  const output = add(1, 2, 3, 18, 34, 96);

  return (
    <>
      Hello, world! {output}
    </>
  )
};
