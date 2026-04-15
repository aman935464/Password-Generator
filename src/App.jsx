import React, { useState } from "react";

function PasswordGenetetor() {
  const [passwordLength, setPasswordLength] = useState(8);
  const [includeUppercase, setIncludeUppercase] = useState(true);
  const [includeLowercase, setIncludeLowercase] = useState(true);
  const [includeNumber, setIncludeNumber] = useState(true);
  const [includeSymbol, setIncludeSymbol] = useState(false);
  const [password, setPassword] = useState("");

  const generatePassword = () => {
    let charactor = "";
    if (includeUppercase) {
      charactor += "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
    }
    if (includeLowercase) {
      charactor += "abcdefghijklmnopqrstuvwxyz";
    }
    if (includeNumber) {
      charactor += "0123456789";
    }
    if (includeSymbol) {
      charactor += "!@#$%^&*";
    }
    if (!charactor) {
      alert("select Atleast one option");
      return;
    }
    let newPassword = "";
    for (let i = 0; i < passwordLength; i++) {
      const randomIndex = Math.floor(Math.random() * charactor.length);
      newPassword += charactor[randomIndex];
    }
    setPassword(newPassword);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 p-4">
      <div className="w-full max-w-md bg-white shadow-lg rounded-2xl p-6">
        <h2 className="text-2xl font-bold text-center mb-4">
          Password Generator
        </h2>
        <label className="block text-sm font-medium mb-1">
          Password Length
        </label>
        <input
          type="number"
          value={passwordLength}
          onChange={(e) => setPasswordLength(e.targetF.value)}
          className="w-full border rounded-lg px-3 py-2 outline-none focus:ring-2 focus:ring-blue-400"
        />

        <div className="space-y-2 mb-4 text-sm">
          <label className="flex items-center gap-2">
            <input
              type="checkbox"
              checked={includeNumber}
              onChange={() => setIncludeNumber(!includeNumber)}
            />
            Number
          </label>
          <br />
          <label className="flex items-center gap-2">
            <input
              type="checkbox"
              checked={includeUppercase}
              onChange={() => setIncludeUppercase(!includeUppercase)}
            />
            Uppercase
          </label>
          <br />
          <label className="flex items-center gap-2">
            <input
              type="checkbox"
              checked={includeLowercase}
              onChange={() => setIncludeLowercase(!includeLowercase)}
            />
            Lowercase
          </label>
          <br />
          <label className="flex items-center gap-2">
            <input
              type="checkbox"
              checked={includeSymbol}
              onChange={() => setIncludeSymbol(!includeSymbol)}
            />
            Symbol
          </label>
        </div>
        <button
          onClick={generatePassword}
          className="w-full bg-blue-500 hover:bg-blue-600 text-white py-2 rounded-lg transition"
        >
          Generate Password
        </button>
        <h5 className="font-bold text-2xl font-bold text-center mb-4 w-auto m-[10px] h-auto bg-green-100 border-1  text-gray-600">{password}</h5>
      </div>
    </div>
  );
}

export default PasswordGenetetor;
