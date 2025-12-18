import { useState } from "react";
import { validateUser } from "../utils/validation";

export default function AddUserForm({ onAdd }) {
  const [form, setForm] = useState({ name: "", email: "", phone: "" });
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});

  const change = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const blur = (e) => {
    setTouched({ ...touched, [e.target.name]: true });
  };

  const submit = (e) => {
    e.preventDefault();

    const validation = validateUser(form);
    setErrors(validation);
    setTouched({ name: true, email: true, phone: true });

    if (Object.keys(validation).length === 0) {
      onAdd(form);
      setForm({ name: "", email: "", phone: "" });
      setErrors({});
      setTouched({});
    }
  };

  const fields = [
    { name: "name", label: "Full Name", icon: "👤" },
    { name: "email", label: "Email Address", icon: "📧" },
    { name: "phone", label: "Phone Number", icon: "📱" },
  ];

  return (
    <form
      onSubmit={submit}
      className="space-y-6 bg-gray-950 p-6 rounded-2xl border border-gray-800 shadow-xl"
    >
      <h2 className="text-xl font-semibold text-white tracking-wide">
        Add New User
      </h2>

      {fields.map(({ name, label, icon }) => {
        const hasError = errors[name] && touched[name];

        return (
          <div key={name} className="relative">
            <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">
              {icon}
            </span>

            <input
              name={name}
              value={form[name]}
              onChange={change}
              onBlur={blur}
              placeholder=" "
              className={`
                peer w-full pl-10 pr-4 py-3 bg-gray-900 text-white
                border rounded-xl outline-none transition-all
                ${
                  hasError
                    ? "border-red-500 ring-2 ring-red-500/30 animate-shake"
                    : "border-gray-700 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/30"
                }
              `}
            />

            <label
              className="
                absolute left-10 top-1/2 -translate-y-1/2 text-gray-400
                pointer-events-none transition-all
                peer-placeholder-shown:top-1/2
                peer-placeholder-shown:text-sm
                peer-focus:top-2 peer-focus:text-xs peer-focus:text-blue-400
                peer-not-placeholder-shown:top-2 peer-not-placeholder-shown:text-xs
              "
            >
              {label}
            </label>

            {hasError && (
              <p className="mt-1 text-sm text-red-400">{errors[name]}</p>
            )}
          </div>
        );
      })}

      <button
        className="
          w-full py-3 rounded-xl font-medium text-white
          bg-gradient-to-r from-blue-600 to-indigo-600
          hover:from-blue-500 hover:to-indigo-500
          shadow-lg shadow-blue-600/20
          transition-all active:scale-95
        "
      >
        Add User
      </button>

      {/* subtle helper */}
      <p className="text-xs text-gray-500 text-center">
        All fields are required • No spam • No nonsense
      </p>
    </form>
  );
}
