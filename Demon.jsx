import { useState } from "react";

export default function Demon() {
  const [clients, setClients] = useState([
    { id: 1, name: "AB Blåbär", orgnr: "556123-4567" },
    { id: 2, name: "Kalles Städservice", orgnr: "750101-1234" },
    { id: 3, name: "Redovisning & Co", orgnr: "969696-7890" },
  ]);

  const [selectedClient, setSelectedClient] = useState(null);
  const [invoice, setInvoice] = useState(null);
  const [entry, setEntry] = useState({ date: "", description: "", debit: "", credit: "" });

  const handleUpload = (e) => {
    const file = e.target.files[0];
    if (file) setInvoice(file);
  };

  const handleCreateEntry = () => {
    alert("Verifikation skapad: " + JSON.stringify(entry));
    setEntry({ date: "", description: "", debit: "", credit: "" });
  };

  return (
    <div style={{ padding: "2rem", fontFamily: "sans-serif" }}>
      <h1>Demon Bokföringssystem</h1>
      <div style={{ display: "flex", gap: "2rem" }}>
        <div>
          <h2>Klienter</h2>
          <ul>
            {clients.map((client) => (
              <li key={client.id}>
                <button onClick={() => setSelectedClient(client)}>
                  {client.name}
                </button>
              </li>
            ))}
          </ul>
        </div>

        {selectedClient && (
          <div>
            <h2>{selectedClient.name}</h2>
            <div>
              <label>Ladda upp faktura (PDF):</label><br />
              <input type="file" accept="application/pdf" onChange={handleUpload} />
              {invoice && <p>Uppladdad: {invoice.name}</p>}
            </div>

            <div style={{ marginTop: "1rem" }}>
              <label>Datum:</label><br />
              <input value={entry.date} onChange={(e) => setEntry({ ...entry, date: e.target.value })} /><br />
              <label>Beskrivning:</label><br />
              <textarea value={entry.description} onChange={(e) => setEntry({ ...entry, description: e.target.value })}></textarea><br />
              <label>Debet:</label><br />
              <input value={entry.debit} onChange={(e) => setEntry({ ...entry, debit: e.target.value })} /><br />
              <label>Kredit:</label><br />
              <input value={entry.credit} onChange={(e) => setEntry({ ...entry, credit: e.target.value })} /><br />
              <button onClick={handleCreateEntry}>Spara verifikation</button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}