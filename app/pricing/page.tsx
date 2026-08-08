import Navbar from "@/components/Navbar";
import PaymentModal from "@/components/PaymentModal";
const plans = [
  {
    name: "Сарын",
    price: "5,900₮",
    perMonth: "5,900₮/сар",
    badge: null,
    features: ["Бvх манга унших", "Шинэ бvлгvvдийг шуvд унших", "HD чанарын зураг"],
  },
  {
    name: "Улирлын",
    price: "15,600₮",
    perMonth: "5,200₮/сар",
    badge: "Хамгийн их сонгодог",
    features: [
      "Бvх манга унших",
      "Шинэ бvлгvvдийг шуvд унших",
      "HD чанарын зураг",
      "9% хэмнэлт",
    ],
  },
  {
    name: "Хагас жилийн",
    price: "29,400₮",
    perMonth: "4,900₮/сар",
    badge: "Хамгийн ашигтай",
    features: [
      "Бvх манга унших",
      "Шинэ бvлгvvдийг шуvд унших",
      "HD чанарын зураг",
      "21% хэмнэлт",
    ],
  },
];

export default function PricingPage() {
  return (
    <main className="min-h-screen bg-black text-white">
      <Navbar />

      <div className="max-w-5xl mx-auto px-6 py-16 text-center">
        <h1 className="text-3xl font-bold mb-2">Багц авах</h1>
        <p className="text-zinc-500 mb-12">
          Манай гаргалтуудыг бүгдийн үзэхийг хүсвэл эрх авах шаардлагатай баярлалаа.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {plans.map((plan) => (
            <div
              key={plan.name}
              className={`relative bg-zinc-900 rounded-xl p-6 border ${
                plan.badge === "Хамгийн их сонгодог"
                  ? "border-orange-600"
                  : "border-zinc-800"
              }`}
            >
              {plan.badge && (
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 bg-red-600 text-white text-xs px-3 py-1 rounded-full whitespace-nowrap">
                  ★ {plan.badge}
                </span>
              )}

              <h2 className="text-lg font-semibold mt-2">{plan.name}</h2>
              <p className="text-3xl font-bold mt-3">{plan.price}</p>
              <p className="text-zinc-500 text-sm mb-6">{plan.perMonth}</p>

              <ul className="text-left space-y-2 mb-6">
                {plan.features.map((f) => (
                  <li key={f} className="flex items-center gap-2 text-sm text-zinc-300">
                    <span className="text-green-500">✓</span>
                    {f}
                  </li>
                ))}
              </ul>

              <PaymentModal planName={plan.name} price={plan.price} />
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}