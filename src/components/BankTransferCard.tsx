"use client";
import { useState } from "react";

type BankAccount = { bank: string; accountName: string; accountNumber: string };

// "Amplop digital" versi sederhana — tampilkan info rekening dengan tombol
// salin nomor. Ini BUKAN payment gateway (transfer manual oleh tamu).
// Nanti kalau integrasi DompetX sudah jalan, ini bisa ditambah tombol
// "Kirim via DompetX" di sebelah tombol salin.
export default function BankTransferCard({ accounts }: { accounts: BankAccount[] }) {
  const [copiedIndex, setCopiedIndex] = useState<number | null>(null);

  function copy(text: string, index: number) {
    navigator.clipboard.writeText(text);
    setCopiedIndex(index);
    setTimeout(() => setCopiedIndex(null), 1500);
  }

  if (!accounts || accounts.length === 0) return null;

  return (
    <div className="max-w-md mx-auto space-y-3">
      {accounts.map((acc, i) => (
        <div key={i} className="border rounded-xl p-4 flex justify-between items-center">
          <div>
            <p className="text-sm font-medium">{acc.bank}</p>
            <p className="text-xs opacity-70">{acc.accountName}</p>
            <p className="text-sm tracking-wider mt-1">{acc.accountNumber}</p>
          </div>
          <button
            onClick={() => copy(acc.accountNumber, i)}
            className="text-xs border rounded-full px-3 py-1.5"
          >
            {copiedIndex === i ? "Tersalin!" : "Salin"}
          </button>
        </div>
      ))}
    </div>
  );
}
