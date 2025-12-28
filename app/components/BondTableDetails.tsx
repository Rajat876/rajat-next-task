export default function BondTableDetails() {
  const data = [
    { id: 1, name: "HDFC Bond", quantity: 100, price: "₹1,050", value: "₹1,05,000", yield: "6.5%" },
    { id: 2, name: "ICICI Bond", quantity: 50, price: "₹1,020", value: "₹51,000", yield: "6.2%" },
  ];

  return (
    <table className="w-full border-collapse">
      <thead>
        <tr className="bg-gray-100">
          <th className="border p-2 text-left">Bond Name</th>
          <th className="border p-2 text-left">Quantity</th>
          <th className="border p-2 text-left">Price</th>
          <th className="border p-2 text-left">Value</th>
          <th className="border p-2 text-left">Yield</th>
        </tr>
      </thead>
      <tbody>
        {data.map((row) => (
          <tr key={row.id} className="hover:bg-gray-50">
            <td className="border p-2">{row.name}</td>
            <td className="border p-2">{row.quantity}</td>
            <td className="border p-2">{row.price}</td>
            <td className="border p-2">{row.value}</td>
            <td className="border p-2">{row.yield}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}