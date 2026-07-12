import { useState } from "react";
import { FaRegCopy, FaCheck } from "react-icons/fa";

function CopyButton({ text }) {
  const [copied, setCopied] = useState(false);

  async function copyText() {
    try {
      await navigator.clipboard.writeText(text);

      setCopied(true);

      setTimeout(() => {
        setCopied(false);
      }, 2000);

    } catch (error) {
      console.error(error);
    }
  }

  return (
    <button
      onClick={copyText}
      className="
      flex
      items-center
      gap-2
      px-3
      py-2
      rounded-lg
      bg-slate-100
      hover:bg-blue-600
      hover:text-white
      transition
      text-sm
      font-medium
      "
    >
      {copied ? <FaCheck /> : <FaRegCopy />}

      {copied ? "Copied" : "Copy"}
    </button>
  );
}

export default CopyButton;