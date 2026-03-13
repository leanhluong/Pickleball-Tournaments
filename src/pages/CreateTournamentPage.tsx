import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowLeft, Trophy, Save } from "lucide-react";

interface FormData {
  name: string;
  description: string;
  type: "singles" | "doubles";
  numGroups: number;
  scoringFormat: "best_of_1" | "best_of_3";
  date: string;
  location: string;
}

export default function CreateTournamentPage() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const [form, setForm] = useState<FormData>({
    name: "",
    description: "",
    type: "singles",
    numGroups: 2,
    scoringFormat: "best_of_3",
    date: "",
    location: "",
  });
  const [errors, setErrors] = useState<Partial<Record<keyof FormData, string>>>({});

  const validate = (): boolean => {
    const errs: Partial<Record<keyof FormData, string>> = {};
    if (!form.name || form.name.length < 3) errs.name = "Tên giải phải có ít nhất 3 ký tự.";
    if (form.numGroups < 1 || form.numGroups > (form.type === "singles" ? 4 : 2))
      errs.numGroups = `${form.type === "singles" ? "Đơn: 1-4 bảng" : "Đôi: 1-2 bảng"}`;
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setLoading(true);
    await new Promise((r) => setTimeout(r, 900));
    setLoading(false);
    setSuccess(true);
    setTimeout(() => navigate("/tournaments"), 1500);
  };

  const field = (key: keyof FormData, val: any) =>
    setForm((prev) => ({ ...prev, [key]: val }));

  const maxGroups = form.type === "singles" ? 4 : 2;

  if (success) {
    return (
      <div className="flex flex-col items-center justify-center min-h-64 px-6 py-16 text-center">
        <div className="w-16 h-16 rounded-full bg-green-100 flex items-center justify-center mb-4">
          <Trophy className="w-8 h-8 text-green-600" />
        </div>
        <h2 className="text-gray-800 mb-2">Tạo giải đấu thành công!</h2>
        <p className="text-gray-400 text-sm">Đang chuyển hướng...</p>
      </div>
    );
  }

  return (
    <div className="max-w-lg mx-auto px-4 py-6">
      {/* Header */}
      <div className="flex items-center gap-3 mb-6">
        <button
          onClick={() => navigate(-1)}
          className="w-9 h-9 rounded-xl bg-gray-100 flex items-center justify-center text-gray-600 hover:bg-gray-200 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
        </button>
        <div>
          <h1 className="text-gray-800">Tạo giải đấu</h1>
          <p className="text-gray-400 text-sm">Điền thông tin bên dưới</p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-5">
        {/* Name */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1.5">
            Tên giải <span className="text-red-500">*</span>
          </label>
          <input
            type="text"
            value={form.name}
            onChange={(e) => field("name", e.target.value)}
            placeholder="Giải Mùa Xuân 2026"
            className="w-full px-4 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
          />
          {errors.name && <p className="text-red-500 text-xs mt-1">{errors.name}</p>}
        </div>

        {/* Description */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1.5">Mô tả</label>
          <textarea
            value={form.description}
            onChange={(e) => field("description", e.target.value)}
            placeholder="Mô tả giải đấu (không bắt buộc)"
            rows={3}
            className="w-full px-4 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent resize-none"
          />
        </div>

        {/* Type */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1.5">
            Loại <span className="text-red-500">*</span>
          </label>
          <div className="flex gap-3">
            {[
              { val: "singles", label: "Đơn" },
              { val: "doubles", label: "Đôi" },
            ].map(({ val, label }) => (
              <button
                key={val}
                type="button"
                onClick={() => {
                  field("type", val);
                  if (val === "doubles" && form.numGroups > 2) field("numGroups", 2);
                }}
                className={`flex-1 py-2.5 rounded-xl text-sm font-medium border-2 transition-colors ${
                  form.type === val
                    ? "border-green-500 bg-green-50 text-green-700"
                    : "border-gray-200 text-gray-600 hover:border-gray-300"
                }`}
              >
                {label}
              </button>
            ))}
          </div>
        </div>

        {/* Num groups */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1.5">
            Số bảng <span className="text-red-500">*</span>
            <span className="text-gray-400 font-normal ml-1">
              ({form.type === "singles" ? "1-4 bảng" : "1-2 bảng"}, mỗi bảng 4 người)
            </span>
          </label>
          <div className="flex gap-2">
            {Array.from({ length: maxGroups }, (_, i) => i + 1).map((n) => (
              <button
                key={n}
                type="button"
                onClick={() => field("numGroups", n)}
                className={`flex-1 py-2.5 rounded-xl text-sm font-medium border-2 transition-colors ${
                  form.numGroups === n
                    ? "border-green-500 bg-green-50 text-green-700"
                    : "border-gray-200 text-gray-600 hover:border-gray-300"
                }`}
              >
                {n}
              </button>
            ))}
          </div>
          <p className="text-xs text-gray-400 mt-1">
            Tổng {form.numGroups * 4} người chơi
          </p>
          {errors.numGroups && <p className="text-red-500 text-xs mt-1">{errors.numGroups}</p>}
        </div>

        {/* Scoring format */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1.5">Thể thức tính điểm</label>
          <div className="flex gap-3">
            {[
              { val: "best_of_1", label: "Best of 1" },
              { val: "best_of_3", label: "Best of 3" },
            ].map(({ val, label }) => (
              <button
                key={val}
                type="button"
                onClick={() => field("scoringFormat", val)}
                className={`flex-1 py-2.5 rounded-xl text-sm font-medium border-2 transition-colors ${
                  form.scoringFormat === val
                    ? "border-green-500 bg-green-50 text-green-700"
                    : "border-gray-200 text-gray-600 hover:border-gray-300"
                }`}
              >
                {label}
              </button>
            ))}
          </div>
        </div>

        {/* Date */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1.5">Ngày diễn ra</label>
          <input
            type="date"
            value={form.date}
            onChange={(e) => field("date", e.target.value)}
            min={new Date().toISOString().split("T")[0]}
            className="w-full px-4 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
          />
        </div>

        {/* Location */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1.5">Địa điểm</label>
          <input
            type="text"
            value={form.location}
            onChange={(e) => field("location", e.target.value)}
            placeholder="Sân XYZ, Quận 1, TP.HCM"
            className="w-full px-4 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
          />
        </div>

        {/* Summary */}
        <div className="bg-gray-50 rounded-xl p-4 text-sm space-y-1.5 text-gray-500">
          <h4 className="font-medium text-gray-700 mb-2">Tóm tắt</h4>
          <div className="flex justify-between">
            <span>Loại</span>
            <span className="text-gray-800">{form.type === "singles" ? "Đơn" : "Đôi"}</span>
          </div>
          <div className="flex justify-between">
            <span>Số bảng</span>
            <span className="text-gray-800">{form.numGroups}</span>
          </div>
          <div className="flex justify-between">
            <span>Tổng người</span>
            <span className="text-gray-800 font-semibold text-green-700">{form.numGroups * 4} người</span>
          </div>
          <div className="flex justify-between">
            <span>Thể thức</span>
            <span className="text-gray-800">{form.scoringFormat === "best_of_3" ? "Best of 3" : "Best of 1"}</span>
          </div>
        </div>

        <button
          type="submit"
          disabled={loading}
          className="w-full flex items-center justify-center gap-2 bg-green-600 text-white py-3 rounded-xl font-medium hover:bg-green-700 transition-colors disabled:opacity-60"
        >
          <Save className="w-4 h-4" />
          {loading ? "Đang tạo..." : "Tạo giải đấu"}
        </button>
      </form>
    </div>
  );
}
