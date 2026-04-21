import { useCallback, useState } from "react";
import "./App.css";

function App() {
  const [length, setLength] = useState(10);
  const [pass, setPass] = useState("");
  const [wantNum, setNum] = useState(false);
  const [wantChar, setChar] = useState(false);

  let str = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ";
  if (wantNum) str += "1234567890";
  if (wantChar) str += "!@#$%&/";
  let password = "";

  const generatePass = useCallback(() => {
    let password = "";

    for (let i = 0; i < length; i++) {
      let ind = Math.floor(Math.random() * str.length);
      password += str.charAt(ind);
    }
    setPass(password);
  }, [length, wantNum, wantChar]);

  const copyToClipboard = useCallback(() => {
    navigator.clipboard.writeText(pass);
  }, [pass]);

  return (
    <div className="flex items-center justify-center min-h-screen bg-black">
      <div className="flex flex-wrap flex-col p-2 border rounded-lg bg-gray-500 w-fit h-fit">
        <h1 className="font-semibold text-white text-3xl">
          Password Generator
        </h1>
        <div className="flex flex-row items-center gap-0">
          <input
            type="text"
            value={pass}
            placeholder="password"
            readOnly
            className="border-rounded-lg bg-white border-none h-15 w-150 m-5"
          ></input>
          <button
            className="h-15 w-fit p-2 bg-blue-600 text-white"
            onClick={copyToClipboard}
          >
            Copy
          </button>
        </div>
        <div className="flex flex-row">
          <div className="flex flex-col">
            <input
              type="range"
              min="8"
              max="32"
              className="w-50"
              value={length}
              onChange={(e) => setLength(e.target.value)}
            />
            <p className="w-fit text-white">Length:{length}</p>
          </div>
          <label className="m-5">Numbers</label>
          <input
            type="checkbox"
            checked={wantNum}
            onChange={() => setNum(!wantNum)}
          ></input>
          <label className="m-5">Characters</label>
          <input
            type="checkbox"
            checked={wantChar}
            onChange={() => setChar(!wantChar)}
          ></input>
          <button
            onClick={generatePass}
            className="ml-8 p-2 bg-green-600 text-white rounded"
          >
            Generate Password
          </button>
        </div>
      </div>
    </div>
  );
}
export default App;
