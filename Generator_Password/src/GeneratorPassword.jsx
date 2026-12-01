import { useRef, useState, useEffect } from "react";

function GeneratorPassword() {
  const [password, setPassword] = useState("");
  const [length, setLength] = useState(8);

  const [includeNumbers, setIncludeNumbers] = useState(false);

  const [includeCharacters, setIncludeCharacters] = useState(false);
  const passwordRef = useRef(null);
  const CopyPassword = () => {
    navigator.clipboard.writeText(password);
    passwordRef.current.select();
    passwordRef.current.setSelectionRange(0, 100);
  };

  const ResetPassword = () => {
    setLength(8);
    setIncludeNumbers(false);
    setIncludeCharacters(false);
  };
  const GeneratePassword = () => {
    let pass = "";
    let string = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ";
    const numbers = "0123456789";
    const characters = "!@#$%^&*()_+~`|}{[]:?><,./-=";
    if (includeNumbers) string += numbers;
    if (includeCharacters) string += characters;

    for (let i = 0; i < length; i++) {
      let RandomIndex = Math.floor(Math.random() * string.length);
      let char = string.charAt(RandomIndex);
      pass += char;
    }
    setPassword(pass);
  };
  useEffect(() => {
    GeneratePassword();
  }, [length, includeNumbers, includeCharacters]);

  return (
    <>
      <div className="min-h-screen w-full bg-slate-900 flex items-center justify-center p-4">
        <div className="w-full max-w-md bg-slate-800 text-white rounded-2xl shadow-2xl p-6 border border-slate-700">
          <h1 className="text-2xl font-bold text-center text-blue-400">
            Password Generator
          </h1>

          <div className="flex items-center mt-5 rounded-lg overflow-hidden border border-slate-600 bg-slate-900">
            <input
              type="text"
              readOnly={true}
              value={password}
              ref={passwordRef}
              placeholder="Enter your password"
              className="w-full px-3 py-2.5 bg-transparent text-amber-400 font-mono text-lg outline-none"
            />
            <button
              className="bg-blue-600 text-white px-4 py-2.5 font-medium hover:bg-blue-700 hover:cursor-pointer shrink-0 transition"
              onClick={CopyPassword}
            >
              Copy Password
            </button>
          </div>

          <div className="mt-5">
            <div className="flex justify-between text-sm text-slate-300 mb-1">
              <span>Length</span>
              <span className="font-bold text-blue-400">{length}</span>
            </div>
            <input
              type="range"
              min={0}
              max={100}
              className="hover:cursor-pointer w-full accent-blue-500"
              value={length}
              onChange={(e) => setLength(e.target.value)}
            />
          </div>

          <div className="flex items-center justify-between mt-4 bg-slate-900/60 p-3 rounded-lg border border-slate-700">
            <label
              className="flex items-center gap-2 hover:cursor-pointer text-sm text-slate-200"
              htmlFor="numbers"
            >
              <input
                type="checkbox"
                id="numbers"
                className="w-4 h-4 rounded accent-blue-500 hover:cursor-pointer"
                checked={includeNumbers}
                onChange={(e) => setIncludeNumbers(e.target.checked)}
              />
              Number Allow
            </label>

            <label
              className="flex items-center gap-2 hover:cursor-pointer text-sm text-slate-200"
              htmlFor="characters"
            >
              <input
                type="checkbox"
                id="characters"
                className="w-4 h-4 rounded accent-blue-500 hover:cursor-pointer"
                checked={includeCharacters}
                onChange={(e) => setIncludeCharacters(e.target.checked)}
              />
              Character Allow
            </label>
          </div>

          <div className="grid grid-cols-2 gap-3 mt-5">
            <button
              className="bg-slate-700 text-white rounded-lg p-2.5 font-medium hover:bg-slate-600 hover:cursor-pointer transition"
              onClick={ResetPassword}
            >
              Reset Password
            </button>
            <button
              className="bg-blue-600 text-white rounded-lg p-2.5 font-medium hover:bg-blue-700 hover:cursor-pointer transition"
              onClick={GeneratePassword}
            >
              Generate Password
            </button>
          </div>
        </div>
      </div>
    </>
  );
}

export default GeneratorPassword;
