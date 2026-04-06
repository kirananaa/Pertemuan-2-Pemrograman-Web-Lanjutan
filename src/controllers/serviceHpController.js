exports.getServiceHp = (_req, res) => {
  res.json([
    { id: 1, service: "Ganti LCD", harga: 250000 },
    { id: 2, service: "Ganti Baterai", harga: 150000 },
    { id: 3, service: "Service Software", harga: 100000 },
    { id: 4, service: "Perbaikan Charging", harga: 120000 },
    { id: 5, service: "Ganti Speaker", harga: 80000 }
  ]);
};
